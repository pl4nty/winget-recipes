export default defineShard({
	strategy: 'github-release',
	version: ({ github }) => {
		const {
			groups: [version, patch, build],
		} = Anthelion.match(github.rawTag, /^jdk-(\d+\.\d+\.\d+)(?:\.(\d+))?\+(\d+)/);

		return `${version}.${patch ? patch + build!.padStart(2, '0') : build}`;
	},
	github: {
		owner: 'adoptium',
		repo: 'temurin22-binaries',
		method: 'api-latest',
		assetRegex: /^OpenJDK22U-jdk_x64_windows_hotspot_.+\.msi$/i,
	},
});
