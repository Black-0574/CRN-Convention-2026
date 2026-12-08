import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`announcements\` ADD \`legende_image\` text;`)
  await db.run(sql`ALTER TABLE \`announcements\` ADD \`credit_image\` text;`)
  await db.run(sql`ALTER TABLE \`announcements\` ADD \`lien_video\` text;`)
  await db.run(sql`ALTER TABLE \`announcements\` ADD \`seo_titre\` text;`)
  await db.run(sql`ALTER TABLE \`announcements\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`announcements\` ADD \`statut\` text DEFAULT 'brouillon' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`announcements\` ADD \`publie_le\` text;`)
  await db.run(sql`ALTER TABLE \`announcements\` ADD \`auteur\` text;`)
  await db.run(sql`ALTER TABLE \`announcements\` ADD \`fonction_auteur\` text;`)
  await db.run(sql`ALTER TABLE \`announcements\` ADD \`a_la_une\` integer DEFAULT false;`)
  // Actualités existantes : « Publié » si elles étaient affichées, sinon « Brouillon » (outil de
  // rédaction, 8 décembre 2026) ; sans cette ligne, elles disparaîtraient toutes du site.
  await db.run(sql`UPDATE \`announcements\` SET \`statut\` = CASE WHEN \`actif\` = 0 THEN 'brouillon' ELSE 'publie' END;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`announcements\` DROP COLUMN \`legende_image\`;`)
  await db.run(sql`ALTER TABLE \`announcements\` DROP COLUMN \`credit_image\`;`)
  await db.run(sql`ALTER TABLE \`announcements\` DROP COLUMN \`lien_video\`;`)
  await db.run(sql`ALTER TABLE \`announcements\` DROP COLUMN \`seo_titre\`;`)
  await db.run(sql`ALTER TABLE \`announcements\` DROP COLUMN \`seo_description\`;`)
  await db.run(sql`ALTER TABLE \`announcements\` DROP COLUMN \`statut\`;`)
  await db.run(sql`ALTER TABLE \`announcements\` DROP COLUMN \`publie_le\`;`)
  await db.run(sql`ALTER TABLE \`announcements\` DROP COLUMN \`auteur\`;`)
  await db.run(sql`ALTER TABLE \`announcements\` DROP COLUMN \`fonction_auteur\`;`)
  await db.run(sql`ALTER TABLE \`announcements\` DROP COLUMN \`a_la_une\`;`)
}
