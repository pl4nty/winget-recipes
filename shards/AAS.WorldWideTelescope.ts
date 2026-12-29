// Release tags are WWTExplorer@<major>.<minor>.<patch>.0, but upstream PackageVersion
// drops the trailing ".0" (6.1.2), which a JSON tagRegex can't remove together with the prefix.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'WorldWideTelescope',
			repo: 'wwt-windows-client',
			tagRegex: /^WWTExplorer@/,
			sortByVersion: true,
		});
		const {
			captures: { version },
		} = Anthelion.match(
			release.version,
			/^(?<version>\d+\.\d+\.\d+)\.0$/,
			`Unexpected WWTExplorer release version ${release.version}`,
		);

		return { version, data: { release } };
	},
	urls: ({ data: { release } }) => [
		`https://web.wwtassets.org/releases/wwt/wwtsetup-${release.version}.msi`,
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'WorldWideTelescope',
		repo: 'wwt-windows-client',
		tag: release.rawTag,
		cleanup: false,
	}),
});
