alter table public.submissions drop constraint submissions_form_type_check;

alter table public.submissions
  add constraint submissions_form_type_check
  check (form_type in ('contact', 'quote', 'request-a-quote', 'rma'));
