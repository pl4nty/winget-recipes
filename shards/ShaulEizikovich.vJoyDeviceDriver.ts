export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://sourceforge.net/projects/vjoystick/files/latest/download'],
		regex: /\/vjoystick\/Beta%202\.x\/(\d+(?:\.\d+)+)-(?<date>\d+)\//i,
	},
	urls: [
		'https://sourceforge.net/projects/vjoystick/files/Beta%202.x/{version}-{captures.date}/vJoySetup.exe/download',
	],
});
