import { newestFolder } from '../../scripts/shards-lib/KDE';

const project = 'https://cdn.kde.org/ci-builds/education/kstars/';

export default defineShard({
	strategy: async () => {
		const release = await newestFolder(project, /^stable-\d+(?:\.\d+)+$/);
		const folder = `${project}${release}/windows/`;
		const {
			groups: [file],
		} = Anthelion.match(
			await Anthelion.ky(folder).text(),
			/href="(kstars-[^"]*-\d+-windows-cl-msvc\d+-x86_64\.exe)"/,
			`No installer in ${folder}`,
		);

		return { version: release.replace('stable-', ''), data: { url: `${folder}${file}` } };
	},
	urls: ({ data: { url } }) => [url],
});
