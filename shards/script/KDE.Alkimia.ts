import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const dir = 'https://cdn.kde.org/ci-builds/office/alkimia/master/windows/';

async function getText(url: string) {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${url} returned ${response.status}`);
	return response.text();
}

// KDE ships Windows builds of Alkimia only from master CI, and keeps one build at a time.
// The installer reports the default target of KDE's Craft blueprint as its version, not the version in master's
// CMakeLists.txt. That version stays the same across builds, so the build number is the state.
export default defineShard(async () => {
	const {
		captures: { file, build },
	} = match(
		await getText(dir),
		/href="(?<file>alkimia-master-(?<build>\d+)-windows-cl-msvc\d+-x86_64\.exe)"/,
		'No Alkimia Windows installer found',
	);
	const {
		captures: { version },
	} = match(
		await getText('https://invent.kde.org/packaging/craft-blueprints-kde/-/raw/master/extragear/alkimia/alkimia.py'),
		/self\.defaultTarget = "(?<version>\d+(?:\.\d+)+)"/,
		'No Alkimia version found in the Craft blueprint',
	);

	return {
		version: `${version}`,
		urls: () => [`${dir}${file}`],
		state: `${build}`,
		replace: true,
		skipPrCheck: true,
		releaseNotes: { releaseNotesUrl: 'https://invent.kde.org/office/alkimia/-/commits/master' },
	};
});
