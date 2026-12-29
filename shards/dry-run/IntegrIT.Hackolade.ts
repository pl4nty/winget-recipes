export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hackolade.com/versionInfo/ReadMe.txt',
		regex: /\s*in\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://s3-eu-west-1.amazonaws.com/hackolade/previous/v{version}/Hackolade-win64-setup-signed.exe',
	],
});
