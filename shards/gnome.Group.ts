const base = 'https://download.gnome.org/binaries';

const newest = async (url: string, regex: RegExp) => {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${url} returned ${response.status}`);
	const latest = [...(await response.text()).matchAll(regex)]
		.map(([, version]) => version!)
		// gtkmm versions end in a build number (2.22.0-2).
		.sort((a, b) => Anthelion.compareVersions(a.replace('-', '.'), b.replace('-', '.')))
		.at(-1);
	if (!latest) throw new Error(`No match for ${regex} in ${url}`);
	return latest;
};

// Windows builds are in one folder for each release series (0.14/), so find the newest folder, then its newest installer.
const seriesFolders = (folder: string, installer: RegExp) => async () => {
	const series = await newest(`${base}/${folder}/`, /href="(\d+(?:\.\d+)*)\/"/g);
	const version = await newest(`${base}/${folder}/${series}/`, installer);

	return { version, data: { series } };
};

export default {
	'gnome.Planner': defineShard({
		strategy: seriesFolders('win32/planner', /href="planner-(\d+(?:\.\d+)+)\.exe"/gi),
		urls: ({ version, data: { series } }) => [
			`${base}/win32/planner/${series}/planner-${version}.exe`,
		],
	}),
	'gnome.Tasque': defineShard({
		strategy: seriesFolders('win32/tasque', /href="TasqueSetup_(\d+(?:\.\d+)+)\.msi"/g),
		urls: ({ version, data: { series } }) => [
			`${base}/win32/tasque/${series}/TasqueSetup_${version}.msi`,
		],
	}),
	'gnome.gitg': defineShard({
		strategy: seriesFolders('win64/gitg', /gitg-x86_64-(\d+(?:\.\d+)+)\.msi/g),
		urls: ({ version, data: { series } }) => [
			`${base}/win64/gitg/${series}/gitg-x86_64-${version}.msi`,
		],
		releaseNotes: { releaseNotesUrl: 'https://gitlab.gnome.org/GNOME/gitg/-/blob/master/NEWS' },
	}),
	'gnome.gtkmm': defineShard({
		strategy: seriesFolders('win64/gtkmm', /href="gtkmm-win64-devel-(\d+(?:\.\d+)+-\d+)\.exe"/gi),
		urls: ({ version, data: { series } }) =>
			['win64', 'win32'].map(
				(platform) => `${base}/${platform}/gtkmm/${series}/gtkmm-${platform}-devel-${version}.exe`,
			),
	}),
};
