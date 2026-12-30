import { latestUpstreamVersion } from '../../scripts/shards-lib/winget';

// The link holds only the first two parts of the version, so look for the next minor and major line.
const link = (major: number, minor: number) =>
	`https://sedl.360tpcdn.com/se/namiworkent_${major}.${minor}_setup.exe`;

const exists = async (major: number, minor: number) => {
	const response = await fetch(link(major, minor), { method: 'HEAD' });
	return response.ok && !response.headers.get('content-type')?.startsWith('text/html');
};

export default defineShard({
	strategy: async () => {
		const latest = await latestUpstreamVersion('360.NamiWork.Enterprise');
		let [major, minor] = latest.split('.').map(Number) as [number, number];
		if (!(await exists(major, minor))) throw new Error(`No installer for ${major}.${minor}`);
		for (;;) {
			if (await exists(major, minor + 1)) minor++;
			else if (await exists(major + 1, 0)) [major, minor] = [major + 1, 0];
			else break;
		}

		return { version: `${major}.${minor}`, data: { links: [link(major, minor)] } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
