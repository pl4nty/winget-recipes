// Package Ids can contain commas, so those fields are quoted.
export const formatRow = (fields: string[]) =>
	fields.map((field) => (/[",]/.test(field) ? `"${field.replaceAll('"', '""')}"` : field)).join(',');

export const parseRow = (row: string) =>
	[...row.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(
		([, quoted, plain]) => quoted?.replaceAll('""', '"') ?? plain!,
	);
