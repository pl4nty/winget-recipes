export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/old-photo-restoration-software/',
		regex:
			/h\d+\.\d+l-\d+\.\d+,\d+\.\d+,\d+\.\d+,\d+\.\d+H\d+\.\d+l-\d+\.\d+-\d+\.\d+-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/UsbDriveEncryptionSetup.exe'],
});
