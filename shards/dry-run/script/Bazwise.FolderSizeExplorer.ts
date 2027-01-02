import { defineShard } from 'anthelion';

// The download link redirects to a dated ZIP whose name does not carry the package version, so it comes from the MSI inside.
export default defineShard(async () => {
	const response = await fetch('https://www.folder-size-explorer.com/download-fse.php', { method: 'HEAD', redirect: 'manual' });
	const url = response.headers.get('location');
	if (!url) throw new Error('No Folder Size Explorer download redirect');

	return {
		version: { source: 'display' },
		urls: () => [{ url, nestedInstallerMatches: ['FolderSizeExplorer.msi'] }],
	};
});
