export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kitware',
		repo: 'CMake',
	},
	urls: [
		'https://github.com/Kitware/CMake/releases/download/v{version}/cmake-{version}-windows-i386.zip',
		'https://github.com/Kitware/CMake/releases/download/v{version}/cmake-{version}-windows-x86_64.zip',
		'https://github.com/Kitware/CMake/releases/download/v{version}/cmake-{version}-windows-arm64.zip',
		'https://github.com/Kitware/CMake/releases/download/v{version}/cmake-{version}-windows-i386.msi',
		'https://github.com/Kitware/CMake/releases/download/v{version}/cmake-{version}-windows-x86_64.msi',
		'https://github.com/Kitware/CMake/releases/download/v{version}/cmake-{version}-windows-arm64.msi',
	],
});
