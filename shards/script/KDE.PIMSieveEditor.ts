import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const dir = 'https://cdn.kde.org/ci-builds/pim/pim-sieve-editor/master/windows/';

// KDE keeps only the newest master build, so the version is always "master" and the build number is the state.
// skipPrCheck is needed because that version already exists in winget-pkgs.
export default defineShard(async () => {
	const {
		captures: { file, build },
	} = match(
		await fetch(dir).then((response) => response.text()),
		/href="(?<file>pim-sieve-editor-master-(?<build>\d+)-windows-cl-msvc\d+-x86_64\.exe)"/,
		'No PIM Sieve Editor installer found',
	);

	return {
		version: 'master',
		// One entry each for the user and machine scopes.
		urls: () => [`${dir}${file}`, `${dir}${file}`],
		state: `${build}`,
		replace: true,
		skipPrCheck: true,
		releaseNotes: { releaseNotesUrl: 'https://invent.kde.org/pim/pim-sieve-editor/-/commits/master' },
	};
});
