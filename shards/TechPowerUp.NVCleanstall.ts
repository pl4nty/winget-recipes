export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.techpowerup.com/download/techpowerup-nvcleanstall/',
		regex: /NVCleanstall[ _]v?(\d+\.\d+\.\d+)/i,
	},
	urls: ['https://closest-dl.techpowerup.com/files/NVCleanstall_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.techpowerup.com/download/techpowerup-nvcleanstall/',
	},
});
