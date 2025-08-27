CREATE TABLE magic_messages(
    id integer GENERATED ALWAYS AS IDENTITY NOT NULL,
    create_time date,
    message varchar(255),
    PRIMARY KEY(id)
);

INSERT INTO magic_messages (message, create_time) VALUES 
('It is certain.', now()), ('It is decidedly so.', now()), ('Without a doubt.', now()), ('Yes, definitely.', now()), ('You may rely on it.', now()), ('As I see it, yes.', now()), ('Most likely.', now()), ('Outlook good.', now()), ('Yes.', now()), ('Signs point to yes.', now());

CREATE OR REPLACE PROCEDURE proc_get_random_message(p_timeout INT, OUT p_message VARCHAR(100))
LANGUAGE plpgsql
AS $$
BEGIN
    -- create an error if the user wants
    IF p_timeout = 6 THEN
        select not_a_field into p_message from magic_messages order by random() limit 1;
    ELSE
        select pg_sleep(p_timeout) into p_message;
        select message into p_message from magic_messages order by random() limit 1;
    END IF;
END;
$$;
