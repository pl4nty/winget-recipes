export default {
	'HandBrake.HandBrake': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'HandBrake',
			repo: 'HandBrake',
		},
		urls: [
			'https://github.com/HandBrake/HandBrake/releases/download/{version}/HandBrake-{version}-x86_64-Win_GUI.exe',
			'https://github.com/HandBrake/HandBrake/releases/download/{version}/HandBrake-{version}-arm64-Win_GUI.exe',
		],
	}),
	'HandBrake.HandBrake.CLI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'HandBrake',
			repo: 'HandBrake',
		},
		urls: [
			'https://github.com/HandBrake/HandBrake/releases/download/{version}/HandBrakeCLI-{version}-win-x86_64.zip',
			'https://github.com/HandBrake/HandBrake/releases/download/{version}/HandBrakeCLI-{version}-win-aarch64.zip',
		],
	}),
};
