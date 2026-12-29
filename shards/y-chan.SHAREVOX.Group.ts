function sharevox(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'SHAREVOX',
			repo: 'sharevox',
		},
		urls: [
			{
				url: `https://github.com/SHAREVOX/sharevox/releases/download/{github.rawTag}/sharevox-windows-${file}-{version}.zip`,
				nestedInstallerMatches: ['SHAREVOX/SHAREVOX.exe'],
			},
		],
	});
}

export default {
	'y-chan.SHAREVOX': sharevox('directml'),
	'y-chan.SHAREVOX.CPU': sharevox('cpu'),
	'y-chan.SHAREVOX.NVIDIA': sharevox('nvidia'),
};
