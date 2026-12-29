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
		repo: 'temurin16-binaries',
		method: 'api-latest',
		assetRegex: /^OpenJDK16U-jdk_(?:x86-32|x64)_windows_hotspot_.+\.msi$/i,
	},
});
