const page = 'https://www.microsoft.com/en-us/download/details.aspx?id=103324';

// One zip holds an MSI per Windows release. The download page only gives the version of the zip.
export const updateHealthTools = (windows: string) =>
	defineShard({
		strategy: async () => {
			const {
				groups: [url],
			} = Anthelion.match(
				await fetch(page).then((response) => response.text()),
				/"(https:\/\/download\.microsoft\.com\/[^"]+\/Expedite_packages\.zip)"/,
			);
			const installer = {
				url,
				nestedInstallerMatches: [`${windows}/UpdHealthTools.msi`],
			};
			const { installers } = await Anthelion.komac.analyzeInstaller(installer);
			const display = installers
				.flatMap((analyzed) => analyzed.appsAndFeaturesEntries)
				.find((entry) => entry.displayVersion)?.displayVersion;
			const version = installers[0]?.versions.product ?? display;
			if (!version) throw new Error(`No version in the ${windows} MSI`);

			return { version: version.replace(/(?:\.0){1,2}$/, ''), data: { installer } };
		},
		urls: ({ data: { installer } }) => [installer],
		releaseNotes: {
			releaseNotesUrl:
				'https://support.microsoft.com/en-us/servicing/os/windows-10/2020/11/kb4023057-update-health-tools-windows-update-service-components',
		},
	});
