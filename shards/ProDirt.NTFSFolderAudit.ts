export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://raw.githubusercontent.com/prodirt-llc/ntfs-folder-audit/HEAD/NTFSFolderAudit.csproj',
		regex: /<Version>([^<]+)<\/Version>/i,
	},
	urls: [
		'https://github.com/prodirt-llc/ntfs-folder-audit/releases/download/initial/NTFSFolderAudit.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://github.com/prodirt-llc/ntfs-folder-audit/releases/download/initial/NTFSFolderAudit.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/prodirt-llc/ntfs-folder-audit/releases/tag/initial',
	},
	replace: true,
});
