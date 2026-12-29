export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://proton.me/download/mail/windows/version.json',
		path: 'Releases.0.Version',
	},
	urls: ['https://proton.me/download/mail/windows/{version}/ProtonMail-desktop.exe'],
});
