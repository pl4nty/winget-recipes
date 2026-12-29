import { newestFolder } from '../../scripts/shards-lib/KDE';

const project = 'https://cdn.kde.org/ci-builds/graphics/glaxnimate/';

export default defineShard({
	strategy: async () => {
		const folder = `${project}${await newestFolder(project, /^release-\d+(?:\.\d+)+$/)}/windows/`;
		const {
			groups: [file, build],
		} = Anthelion.match(
			await Anthelion.ky(folder).text(),
			/href="(glaxnimate-[^"]*-(\d+)-windows-cl-msvc\d+-x86_64\.exe)"/,
			`No installer in ${folder}`,
		);

		return { version: build!, data: { url: `${folder}${file}` } };
	},
	version: {
		source: 'display',
	},
	urls: ({ data: { url } }) => [url],
});
