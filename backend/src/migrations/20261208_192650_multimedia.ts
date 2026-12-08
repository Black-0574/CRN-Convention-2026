import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`galerie_photos\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`titre\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`rubrique\` text NOT NULL,
  	\`alt\` text NOT NULL,
  	\`legende\` text,
  	\`credit\` text,
  	\`actif\` integer DEFAULT true,
  	\`ordre\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	\`sizes_vignette_url\` text,
  	\`sizes_vignette_width\` numeric,
  	\`sizes_vignette_height\` numeric,
  	\`sizes_vignette_mime_type\` text,
  	\`sizes_vignette_filesize\` numeric,
  	\`sizes_vignette_filename\` text,
  	\`sizes_grand_url\` text,
  	\`sizes_grand_width\` numeric,
  	\`sizes_grand_height\` numeric,
  	\`sizes_grand_mime_type\` text,
  	\`sizes_grand_filesize\` numeric,
  	\`sizes_grand_filename\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`galerie_photos_updated_at_idx\` ON \`galerie_photos\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`galerie_photos_created_at_idx\` ON \`galerie_photos\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`galerie_photos_filename_idx\` ON \`galerie_photos\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`galerie_photos_sizes_vignette_sizes_vignette_filename_idx\` ON \`galerie_photos\` (\`sizes_vignette_filename\`);`)
  await db.run(sql`CREATE INDEX \`galerie_photos_sizes_grand_sizes_grand_filename_idx\` ON \`galerie_photos\` (\`sizes_grand_filename\`);`)
  await db.run(sql`CREATE TABLE \`galerie_videos\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`titre\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`rubrique\` text NOT NULL,
  	\`description\` text,
  	\`affiche_id\` integer NOT NULL,
  	\`fichier_id\` integer,
  	\`lien_externe\` text,
  	\`duree\` text,
  	\`actif\` integer DEFAULT true,
  	\`ordre\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`affiche_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`fichier_id\`) REFERENCES \`galerie_videos_fichiers\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`galerie_videos_affiche_idx\` ON \`galerie_videos\` (\`affiche_id\`);`)
  await db.run(sql`CREATE INDEX \`galerie_videos_fichier_idx\` ON \`galerie_videos\` (\`fichier_id\`);`)
  await db.run(sql`CREATE INDEX \`galerie_videos_updated_at_idx\` ON \`galerie_videos\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`galerie_videos_created_at_idx\` ON \`galerie_videos\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`galerie_videos_fichiers\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric
  );
  `)
  await db.run(sql`CREATE INDEX \`galerie_videos_fichiers_updated_at_idx\` ON \`galerie_videos_fichiers\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`galerie_videos_fichiers_created_at_idx\` ON \`galerie_videos_fichiers\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`galerie_videos_fichiers_filename_idx\` ON \`galerie_videos_fichiers\` (\`filename\`);`)
  await db.run(sql`CREATE TABLE \`galerie_audios\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`titre\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`rubrique\` text NOT NULL,
  	\`description\` text,
  	\`duree\` text,
  	\`actif\` integer DEFAULT true,
  	\`ordre\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric
  );
  `)
  await db.run(sql`CREATE INDEX \`galerie_audios_updated_at_idx\` ON \`galerie_audios\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`galerie_audios_created_at_idx\` ON \`galerie_audios\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`galerie_audios_filename_idx\` ON \`galerie_audios\` (\`filename\`);`)
  await db.run(sql`CREATE TABLE \`galerie_audios_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`speakers_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`galerie_audios\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`speakers_id\`) REFERENCES \`speakers\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`galerie_audios_rels_order_idx\` ON \`galerie_audios_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`galerie_audios_rels_parent_idx\` ON \`galerie_audios_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`galerie_audios_rels_path_idx\` ON \`galerie_audios_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`galerie_audios_rels_speakers_id_idx\` ON \`galerie_audios_rels\` (\`speakers_id\`);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`galerie_photos_id\` integer REFERENCES galerie_photos(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`galerie_videos_id\` integer REFERENCES galerie_videos(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`galerie_videos_fichiers_id\` integer REFERENCES galerie_videos_fichiers(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`galerie_audios_id\` integer REFERENCES galerie_audios(id);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_galerie_photos_id_idx\` ON \`payload_locked_documents_rels\` (\`galerie_photos_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_galerie_videos_id_idx\` ON \`payload_locked_documents_rels\` (\`galerie_videos_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_galerie_videos_fichiers_id_idx\` ON \`payload_locked_documents_rels\` (\`galerie_videos_fichiers_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_galerie_audios_id_idx\` ON \`payload_locked_documents_rels\` (\`galerie_audios_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`galerie_photos\`;`)
  await db.run(sql`DROP TABLE \`galerie_videos\`;`)
  await db.run(sql`DROP TABLE \`galerie_videos_fichiers\`;`)
  await db.run(sql`DROP TABLE \`galerie_audios\`;`)
  await db.run(sql`DROP TABLE \`galerie_audios_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	\`venues_id\` integer,
  	\`artists_id\` integer,
  	\`faq_id\` integer,
  	\`speakers_id\` integer,
  	\`products_id\` integer,
  	\`announcements_id\` integer,
  	\`program_days_id\` integer,
  	\`categories_id\` integer,
  	\`plateformes_id\` integer,
  	\`quotas_id\` integer,
  	\`produits_id\` integer,
  	\`variantes_id\` integer,
  	\`commandes_id\` integer,
  	\`reservations_id\` integer,
  	\`evenements_webhook_id\` integer,
  	\`titulaires_id\` integer,
  	\`droits_acces_id\` integer,
  	\`scans_id\` integer,
  	\`retraits_id\` integer,
  	\`points_livraison_id\` integer,
  	\`consentements_id\` integer,
  	\`journal_actions_id\` integer,
  	\`users_id\` integer,
  	\`photos_profil_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`venues_id\`) REFERENCES \`venues\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`artists_id\`) REFERENCES \`artists\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faq_id\`) REFERENCES \`faq\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`speakers_id\`) REFERENCES \`speakers\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`products_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`announcements_id\`) REFERENCES \`announcements\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`program_days_id\`) REFERENCES \`program_days\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`categories_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`plateformes_id\`) REFERENCES \`plateformes\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`quotas_id\`) REFERENCES \`quotas\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`produits_id\`) REFERENCES \`produits\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`variantes_id\`) REFERENCES \`variantes\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`commandes_id\`) REFERENCES \`commandes\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`reservations_id\`) REFERENCES \`reservations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`evenements_webhook_id\`) REFERENCES \`evenements_webhook\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`titulaires_id\`) REFERENCES \`titulaires\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`droits_acces_id\`) REFERENCES \`droits_acces\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`scans_id\`) REFERENCES \`scans\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`retraits_id\`) REFERENCES \`retraits\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`points_livraison_id\`) REFERENCES \`points_livraison\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`consentements_id\`) REFERENCES \`consentements\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`journal_actions_id\`) REFERENCES \`journal_actions\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`photos_profil_id\`) REFERENCES \`photos_profil\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_payload_locked_documents_rels\`("id", "order", "parent_id", "path", "media_id", "venues_id", "artists_id", "faq_id", "speakers_id", "products_id", "announcements_id", "program_days_id", "categories_id", "plateformes_id", "quotas_id", "produits_id", "variantes_id", "commandes_id", "reservations_id", "evenements_webhook_id", "titulaires_id", "droits_acces_id", "scans_id", "retraits_id", "points_livraison_id", "consentements_id", "journal_actions_id", "users_id", "photos_profil_id") SELECT "id", "order", "parent_id", "path", "media_id", "venues_id", "artists_id", "faq_id", "speakers_id", "products_id", "announcements_id", "program_days_id", "categories_id", "plateformes_id", "quotas_id", "produits_id", "variantes_id", "commandes_id", "reservations_id", "evenements_webhook_id", "titulaires_id", "droits_acces_id", "scans_id", "retraits_id", "points_livraison_id", "consentements_id", "journal_actions_id", "users_id", "photos_profil_id" FROM \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new_payload_locked_documents_rels\` RENAME TO \`payload_locked_documents_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_venues_id_idx\` ON \`payload_locked_documents_rels\` (\`venues_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_artists_id_idx\` ON \`payload_locked_documents_rels\` (\`artists_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_faq_id_idx\` ON \`payload_locked_documents_rels\` (\`faq_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_speakers_id_idx\` ON \`payload_locked_documents_rels\` (\`speakers_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_products_id_idx\` ON \`payload_locked_documents_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_announcements_id_idx\` ON \`payload_locked_documents_rels\` (\`announcements_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_program_days_id_idx\` ON \`payload_locked_documents_rels\` (\`program_days_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_categories_id_idx\` ON \`payload_locked_documents_rels\` (\`categories_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_plateformes_id_idx\` ON \`payload_locked_documents_rels\` (\`plateformes_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_quotas_id_idx\` ON \`payload_locked_documents_rels\` (\`quotas_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_produits_id_idx\` ON \`payload_locked_documents_rels\` (\`produits_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_variantes_id_idx\` ON \`payload_locked_documents_rels\` (\`variantes_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_commandes_id_idx\` ON \`payload_locked_documents_rels\` (\`commandes_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_reservations_id_idx\` ON \`payload_locked_documents_rels\` (\`reservations_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_evenements_webhook_id_idx\` ON \`payload_locked_documents_rels\` (\`evenements_webhook_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_titulaires_id_idx\` ON \`payload_locked_documents_rels\` (\`titulaires_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_droits_acces_id_idx\` ON \`payload_locked_documents_rels\` (\`droits_acces_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_scans_id_idx\` ON \`payload_locked_documents_rels\` (\`scans_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_retraits_id_idx\` ON \`payload_locked_documents_rels\` (\`retraits_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_points_livraison_id_idx\` ON \`payload_locked_documents_rels\` (\`points_livraison_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_consentements_id_idx\` ON \`payload_locked_documents_rels\` (\`consentements_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_journal_actions_id_idx\` ON \`payload_locked_documents_rels\` (\`journal_actions_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_photos_profil_id_idx\` ON \`payload_locked_documents_rels\` (\`photos_profil_id\`);`)
}
