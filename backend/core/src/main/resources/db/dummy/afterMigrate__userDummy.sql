DO $$
DECLARE
    v_num INTEGER;
    v_user_id BIGINT;
    v_social_account_id BIGINT;
    v_created_plan_user_id BIGINT;

    v_user_count BIGINT;
    v_social_identity VARCHAR(255);
    v_email VARCHAR(255);
    v_nickname VARCHAR(50);
    v_tag VARCHAR(6);

    v_tag_first_characters CONSTANT TEXT :=
        'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz';

    v_tag_characters CONSTANT TEXT :=
        'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';

    v_prefix_words TEXT[] := ARRAY[
        'Blue', 'Red', 'Sky', 'Star', 'Moon',
        'Sun', 'Rain', 'Snow', 'Dark', 'Light',
        'Tiny', 'Big', 'Wild', 'Soft', 'Fast',
        'Cool', 'Calm', 'Lucky', 'Happy', 'Brave'
    ];

    v_suffix_words TEXT[] := ARRAY[
        'Fox', 'Bear', 'Wolf', 'Cat', 'Dog',
        'Bird', 'Owl', 'Lion', 'Tiger', 'Bunny',
        'Panda', 'Frog', 'Deer', 'Hawk', 'Bee',
        'Ant', 'Fish', 'Duck', 'Goat', 'Lynx'
    ];

    v_tag_length INTEGER;
    v_attempt INTEGER;

BEGIN
    SELECT COUNT(*)
    INTO v_user_count
    FROM users;

    IF v_user_count > 1000 THEN
        RAISE NOTICE 'Dummy users skipped. Current user count: %', v_user_count;
        RETURN;
    END IF;

    FOR v_num IN 1..1000 LOOP

        v_social_identity := 'test-' || LPAD(v_num::TEXT, 3, '0');
        v_email := 'test' || LPAD(v_num::TEXT, 3, '0') || '@example.com';

        -- Generate a random nickname.
        v_nickname :=
            v_prefix_words[
                1 + FLOOR(RANDOM() * ARRAY_LENGTH(v_prefix_words, 1))::INTEGER
            ]
            || ' ' ||
            v_suffix_words[
                1 + FLOOR(RANDOM() * ARRAY_LENGTH(v_suffix_words, 1))::INTEGER
            ];

        -- Create or retrieve the social account.
        INSERT INTO social_accounts (
            social_type,
            social_identity
        )
        VALUES (
            'TEST',
            v_social_identity
        )
        ON CONFLICT (social_type, social_identity)
        DO UPDATE SET
            social_identity = EXCLUDED.social_identity
        RETURNING social_account_id INTO v_social_account_id;

        -- Find an existing connected user.
        SELECT usa.user_id
        INTO v_user_id
        FROM user_social_accounts usa
        WHERE usa.social_account_id = v_social_account_id
        ORDER BY usa.user_id
        LIMIT 1;

        -- Create a user if no connection exists.
        IF v_user_id IS NULL THEN
            INSERT INTO users (
                user_status
            )
            VALUES (
                'ACTIVE'
            )
            RETURNING user_id INTO v_user_id;
        END IF;

        -- Restore or create the social account connection.
        INSERT INTO user_social_accounts (
            user_id,
            social_account_id,
            user_social_status
        )
        VALUES (
            v_user_id,
            v_social_account_id,
            'CONNECTED'
        )
        ON CONFLICT (user_id, social_account_id)
        DO UPDATE SET
            user_social_status = 'CONNECTED';

        -- Generate a unique tag.
        IF NOT EXISTS (
            SELECT 1
            FROM user_profile
            WHERE user_id = v_user_id
        ) THEN

            v_attempt := 0;

            LOOP
                v_attempt := v_attempt + 1;

                IF v_attempt > 100 THEN
                    RAISE EXCEPTION
                        'Failed to generate unique tag for user_id: %',
                        v_user_id;
                END IF;

                v_tag_length :=
                    FLOOR(RANDOM() * 5 + 2)::INTEGER;

                v_tag :=
                    SUBSTRING(
                        v_tag_first_characters,
                        FLOOR(RANDOM() * LENGTH(v_tag_first_characters) + 1)::INTEGER,
                        1
                    );

                FOR i IN 2..v_tag_length LOOP
                    v_tag := v_tag ||
                        SUBSTRING(
                            v_tag_characters,
                            FLOOR(RANDOM() * LENGTH(v_tag_characters) + 1)::INTEGER,
                            1
                        );
                END LOOP;

                EXIT WHEN NOT EXISTS (
                    SELECT 1
                    FROM user_profile
                    WHERE tag = v_tag
                );
            END LOOP;

            -- Create the user profile.
            INSERT INTO user_profile (
                user_id,
                email,
                nickname,
                tel,
                tag,
                profile_image_type,
                profile_image
            )
            VALUES (
                v_user_id,
                v_email,
                v_nickname,
                NULL,
                v_tag,
                'ID',
                'DEFAULT_USER_PROFILE_IMAGE'
            )
            ON CONFLICT (user_id) DO NOTHING;

        END IF;

        -- Create the default FREE plan.
        INSERT INTO user_plan (
            user_id,
            plan_id,
            purchase_id
        )
        VALUES (
            v_user_id,
            0,
            NULL
        )
        ON CONFLICT (user_id) DO NOTHING
        RETURNING user_id INTO v_created_plan_user_id;

        -- Create history only for newly created plans.
        IF v_created_plan_user_id IS NOT NULL THEN
            INSERT INTO user_plan_history (
                user_id,
                plan_id,
                purchase_id,
                reason
            )
            VALUES (
                v_user_id,
                0,
                NULL,
                'CREATED'
            );
        END IF;

        v_created_plan_user_id := NULL;
        v_user_id := NULL;

    END LOOP;

    RAISE NOTICE 'Dummy user generation completed.';

END $$;
