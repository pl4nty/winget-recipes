export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://presono-desktop-app.s3-eu-west-1.amazonaws.com/latest.yml',
	},
	urls: [
		'https://presono-desktop-app.s3-eu-west-1.amazonaws.com/presono-Setup.{version}.exe',
		'https://presono-desktop-app-arm.s3-eu-west-1.amazonaws.com/presono-Setup.{version}-arm64.exe',
		'https://presono-desktop-app.s3-eu-west-1.amazonaws.com/presono-Setup.{version}.msi',
	],
});
