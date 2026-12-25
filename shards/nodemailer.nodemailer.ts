export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nodemailer',
		repo: 'nodemailer-app',
	},
	urls: [
		'https://github.com/nodemailer/nodemailer-app/releases/download/{github.rawTag}/NodemailerApp-{version}.Setup.exe',
	],
});
