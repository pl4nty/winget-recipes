import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The archive lists builds newest first. Builds differ in which architectures they have and whether
// the MSI is named LibreOffice_ or LibreOfficeDev_, so read the file names from each folder.
const archive = 'https://downloadarchive.documentfoundation.org/libreoffice/old/';
const text = async (url: string) => {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${url} answers ${response.status}`);
	return response.text();
};

export default defineShard(async () => {
	const {
		groups: [version, minor],
	} = match(await text(`${archive}?C=N;O=D`), /href="((\d+\.\d+)\.0\.0\.(?:alpha|beta)\d+)\/"/);

	const base = `${archive}${version}/win/`;
	const folders = [...(await text(base)).matchAll(/href="(x86|x86_64|aarch64)\/"/g)].map(([, folder]) => `${base}${folder}/`);
	const urls = (
		await Promise.all(
			folders.map(async (folder) => {
				const file = /href="(LibreOffice(?:Dev)?_[^"]+_Win_(?:x86|x86-64|aarch64)\.msi)"/.exec(await text(folder))?.[1];
				return file ? [folder + file] : [];
			}),
		)
	).flat();
	if (urls.length === 0) throw new Error(`No Windows MSI in ${base}`);

	return {
		version,
		urls: () => urls,
		releaseNotes: { releaseNotesUrl: `https://wiki.documentfoundation.org/ReleaseNotes/${minor}` },
	};
});
