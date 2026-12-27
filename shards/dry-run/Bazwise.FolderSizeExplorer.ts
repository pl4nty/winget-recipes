// The download link redirects to a dated ZIP whose name does not carry the package version, so it comes from the MSI inside.
export default defineShard({
	strategy: async () => {
		const response = await fetch('https://www.folder-size-explorer.com/download-fse.php', {
			method: 'HEAD',
			redirect: 'manual',
		});
		const url = response.headers.get('location');
		if (!url) throw new Error('No Folder Size Explorer download redirect');

		return { version: { source: 'display' }, data: { url } };
	},
	urls: ({ data: { url } }) => [{ url, nestedInstallerMatches: ['FolderSizeExplorer.msi'] }],
});
