import { newestFolder } from '../../scripts/shards-lib/KDE';

const project = 'https://cdn.kde.org/ci-builds/multimedia/kasts/';

export default defineShard({
	strategy: async () => {
		const folder = `${project}${await newestFolder(project, /^release-\d+(?:\.\d+)+$/)}/windows/`;
		const {
			groups: [file, build],
		} = Anthelion.match(
			await Anthelion.ky(folder).text(),
			/href="(kasts-[^"]*-(\d+)-windows-cl-msvc\d+-x86_64\.exe)"/,
			`No installer in ${folder}`,
		);

		return { version: build!, data: { url: `${folder}${file}` } };
	},
	version: {
		source: 'display',
	},
	urls: ({ data: { url } }) => [url],
});
