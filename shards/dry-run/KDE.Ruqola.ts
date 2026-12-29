import { newestFolder } from '../../scripts/shards-lib/KDE';

const project = 'https://cdn.kde.org/ci-builds/network/ruqola/';

export default defineShard({
	strategy: async () => {
		const folder = `${project}${await newestFolder(project, /^\d+(?:\.\d+)+$/)}/windows/`;
		const {
			groups: [file, build],
		} = Anthelion.match(
			await Anthelion.ky(folder).text(),
			/href="(ruqola-[^"]*-(\d+)-windows-cl-msvc\d+-x86_64\.exe)"/,
			`No installer in ${folder}`,
		);

		return { version: build!, data: { url: `${folder}${file}` } };
	},
	version: {
		source: 'display',
	},
	urls: ({ data: { url } }) => [url],
});
