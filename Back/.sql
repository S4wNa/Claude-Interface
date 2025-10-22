
-- tabls auth.users
-- id  UUID unique 
-- email
-- created_at

create table chat (
    title text not null,
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    created_at timestamp with time zone default now()
);

Alter table chat enable row level security ;
create policy " user can only write on their chat"
on chat for insert
with check (auth.uid()=user_id);

create policy " user can only modify their chat"
on chat for update
using (auth.uid()=user_id)
with check (auth.uid()=user_id);


create policy "user can only read their chat"
on chat for select
using (auth.uid()=user_id);

create policy " user can only delete their chat"
on chat for delete
using (auth.uid()=user_id);


create table messages (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    chat_id uuid references chat(id) on delete cascade,
    input_text text not null,
    output_text text not null,
    created_at timestamp with time zone default now(),
    status text check 
        (status in ('on going','success','failed'))
);

Alter table messages enable row level security ;
create policy " user can only write on their messages"
on messages for insert
with check (auth.uid()=user_id);

create policy " user can only modify their messages"
on messages for update
using (auth.uid()=user_id)
with check (auth.uid()=user_id);

create policy "user can only read their messages"
on messages for select
using (auth.uid()=user_id);

create policy " user can only delete their messages"
on messages for delete
using (auth.uid()=user_id);
