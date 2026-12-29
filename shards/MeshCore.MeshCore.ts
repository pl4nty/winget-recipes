// Upstream keeps the leading "v" in PackageVersion (v1.43.0), which Anthelion strips
// from detected versions, so the newest release folder is read from the file index as is.
export default defineShard({
	strategy: async () => {
		const index = await fetch('https://files.liamcottle.net/MeshCore/').then((response) =>
			response.text(),
		);
		const version = [...index.matchAll(/href="\.\/v(\d+(?:\.\d+)+)\/"/g)]
			.map(([, version]) => version!)
			.sort(Anthelion.compareVersions)
			.at(-1);
		if (!version) throw new Error('No MeshCore release folder found');

		return { version, data: { version } };
	},
	version: ({ data: { version } }) => `v${version}`,
	urls: ({ data: { version } }) => [
		`https://files.liamcottle.net/MeshCore/v${version}/MeshCore-v${version}-windows-x64.zip`,
	],
});
