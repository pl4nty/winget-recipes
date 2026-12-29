// This Id tracks the Liquit Workspace 4.2 branch. Download URLs embed the branch and build
// (release/<branch>/<build>/...), which a JSON shard cannot split out of the version.
export default defineShard({
	strategy: async () => {
		const feed = (await (
			await fetch('https://download.liquit.com/updates/liquitworkspace/production.json')
		).json()) as {
			items: { _liquit: { branch: string; version: string } }[];
		};
		const branch = '4.2';
		const version = feed.items
			.map((item) => item._liquit)
			.filter((item) => item.branch === branch)
			.map((item) => item.version)
			.sort(Anthelion.compareVersions)
			.at(-1);
		if (!version) throw new Error(`No Liquit Workspace ${branch} release in the production feed`);
		const build = version.split('.')[2];

		return { version, data: { branch, build } };
	},
	urls: ({ version, data: { branch, build } }) => [
		{
			url: `https://download.liquit.com/release/${branch}/${build}/Liquit-Workspace-PowerShell-${version}.msi`,
			overrides: { Architecture: 'neutral' },
		},
	],
	releaseNotes: ({ version }) => ({
		releaseNotesUrl: `https://docs.liquit.com/docs/lws-release-notes-42#${version.split('.').slice(0, 3).join('')}`,
	}),
});
