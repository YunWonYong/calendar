ALTER TABLE groups
    ADD COLUMN tag VARCHAR(8) NULL;

WITH tags AS (
    SELECT  group_id
         ,  'G' || ROW_NUMBER() OVER(PARTITION BY group_short_name ORDER BY group_id) AS tag
      FROM  groups
)
UPDATE  groups g
   SET  tag = t.tag
     ,  updated_at = CURRENT_TIMESTAMP
  FROM  tags t
 WHERE  g.group_id = t.group_id;


ALTER TABLE groups
    ALTER COLUMN tag SET NOT NULL;

ALTER TABLE groups
    ADD CONSTRAINT uk_groups_short_tag
        UNIQUE(group_short_name, tag);