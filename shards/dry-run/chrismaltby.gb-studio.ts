export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chrismaltby',
		repo: 'gb-studio',
	},
	urls: [
		'https://github.com/chrismaltby/gb-studio/releases/download/v{version}/gb-studio-windows-32bit-standalone.zip',
		'https://github.com/chrismaltby/gb-studio/releases/download/v{version}/gb-studio-windows-32bit-installer.zip',
		'https://github.com/chrismaltby/gb-studio/releases/download/v{version}/gb-studio-windows-64bit-standalone.zip',
		'https://github.com/chrismaltby/gb-studio/releases/download/v{version}/gb-studio-windows-64bit-installer.zip',
	],
});
