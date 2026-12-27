type Sdks = { results: { sdk: { archive_id: number } } };

const api = 'https://onlineservices.epicgames.com/api/cosmos/sdk';

// The installer ships inside the C SDK zip and has its own version (4.3.1-51434439+++UE5+Release-... is 4.3.1).
export default defineShard({
	strategy: async () => {
		const { results }: Sdks = await fetch(api).then((response) => response.json());
		const installer = {
			url: `${api}/download?archive_id=${results.sdk.archive_id}&archive_type=sdk`,
			nestedInstallerMatches: ['SDK/Tools/EpicOnlineServicesInstaller.exe'],
		};
		const { versions } = await Anthelion.komac.analyzeInstaller(installer);
		const version = /^\d+(?:\.\d+)+/.exec(versions.product ?? '')?.[0];
		if (!version) {
			throw new Error(`No version in EpicOnlineServicesInstaller.exe: ${versions.product}`);
		}

		return { version, data: { installer } };
	},
	urls: ({ data: { installer } }) => [installer],
});
