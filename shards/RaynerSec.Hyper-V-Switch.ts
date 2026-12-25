export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RaynerSec',
		repo: 'Hyper-V-Switch',
		tagRegex: /(?<=^\d+\.\d+\.\d+)\.0$/,
	},
	urls: [
		'https://github.com/RaynerSec/Hyper-V-Switch/releases/download/{github.rawTag}/Hyper-V-Switch-{github.tag}-x64-Setup.exe',
		{
			url: 'https://github.com/RaynerSec/Hyper-V-Switch/releases/download/{github.rawTag}/Hyper-V-Switch-{github.tag}-Portable.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['Hyper-V-Switch-x64.exe', 'Hyper-V-Switch-x86.exe'],
		},
		'https://github.com/RaynerSec/Hyper-V-Switch/releases/download/{github.rawTag}/Hyper-V-Switch-{github.tag}-x86-Setup.exe',
		{
			url: 'https://github.com/RaynerSec/Hyper-V-Switch/releases/download/{github.rawTag}/Hyper-V-Switch-{github.tag}-Portable.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['Hyper-V-Switch-x86.exe'],
		},
	],
});
