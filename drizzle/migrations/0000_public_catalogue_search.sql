CREATE EXTENSION IF NOT EXISTS pg_trgm WITH SCHEMA extensions;
CREATE TABLE public.catalogue_books (
 id text PRIMARY KEY, title text NOT NULL, price numeric, departments text[] NOT NULL, class_ids text[] NOT NULL, subject text NOT NULL DEFAULT '', search_text text NOT NULL, summary jsonb NOT NULL
);
GRANT SELECT ON public.catalogue_books TO anon, authenticated;
GRANT ALL ON public.catalogue_books TO service_role;
ALTER TABLE public.catalogue_books ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public catalogue is read only" ON public.catalogue_books FOR SELECT TO anon, authenticated USING (true);
CREATE INDEX catalogue_search_idx ON public.catalogue_books USING gin (search_text extensions.gin_trgm_ops);
CREATE INDEX catalogue_departments_idx ON public.catalogue_books USING gin (departments);
CREATE INDEX catalogue_classes_idx ON public.catalogue_books USING gin (class_ids);
CREATE INDEX catalogue_subject_idx ON public.catalogue_books(subject);
CREATE INDEX catalogue_title_idx ON public.catalogue_books(lower(title) COLLATE "C", id);
CREATE INDEX catalogue_price_idx ON public.catalogue_books(price, lower(title) COLLATE "C", id);
CREATE FUNCTION public.search_catalogue(p_department text DEFAULT 'all', p_query text DEFAULT '', p_class text DEFAULT '', p_subject text DEFAULT '', p_sort text DEFAULT '', p_page integer DEFAULT 1)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY INVOKER SET search_path = public AS $$
DECLARE patterns text[]; total_count bigint; pages integer; current_page integer; results jsonb;
BEGIN
 SELECT array_agg('%' || replace(replace(replace(word, E'\\', E'\\\\'), '%', E'\\%'), '_', E'\\_') || '%') INTO patterns FROM regexp_split_to_table(lower(trim(left(coalesce(p_query,''),256))), '\s+') word WHERE word <> '';
 SELECT count(*) INTO total_count FROM public.catalogue_books WHERE
 (p_department = 'all' OR departments @> ARRAY[p_department]) AND
 (coalesce(p_class,'') = '' OR class_ids @> ARRAY[regexp_replace(lower(p_class), '[.\s]', '', 'g')]) AND
 (coalesce(p_subject,'') = '' OR subject = p_subject) AND
 (patterns IS NULL OR (search_text LIKE patterns[1] AND search_text LIKE ALL(patterns)));
 pages := greatest(1,ceil(total_count / 24.0)::integer);
 current_page := greatest(1,least(coalesce(p_page,1),pages));
 SELECT coalesce(jsonb_agg(summary ORDER BY ordinal),'[]'::jsonb) INTO results FROM (
 SELECT summary, row_number() OVER (ORDER BY
 CASE WHEN p_sort = 'low' THEN price END ASC NULLS LAST,
 CASE WHEN p_sort = 'high' THEN price END DESC NULLS LAST,
 lower(title) COLLATE "C", id) ordinal
 FROM public.catalogue_books WHERE
 (p_department = 'all' OR departments @> ARRAY[p_department]) AND
 (coalesce(p_class,'') = '' OR class_ids @> ARRAY[regexp_replace(lower(p_class), '[.\s]', '', 'g')]) AND
 (coalesce(p_subject,'') = '' OR subject = p_subject) AND
 (patterns IS NULL OR (search_text LIKE patterns[1] AND search_text LIKE ALL(patterns)))
 ORDER BY ordinal LIMIT 24 OFFSET (current_page - 1) * 24
 ) page_rows;
 RETURN jsonb_build_object('items',results,'total',total_count,'page',current_page,'totalPages',pages);
END $$;
REVOKE ALL ON FUNCTION public.search_catalogue(text,text,text,text,text,integer) FROM public;
GRANT EXECUTE ON FUNCTION public.search_catalogue(text,text,text,text,text,integer) TO anon,authenticated,service_role;