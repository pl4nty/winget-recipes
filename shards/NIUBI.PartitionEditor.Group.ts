// The page can drop the last zero (12.0), but the installer's version has three parts (12.0.0).
const version = ({ version }: { version: string }) => version.replace(/^\d+\.\d+$/, '$&.0');

function partitionEditor(file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.hdd-tool.com/js/ipp.js',
			regex: /version:\s*"(?<version>\d+(?:\.\d+)+)"/i,
		},
		version,
		urls: [`https://www.hdd-tool.com/download/NPE_${file}.exe`],
		releaseNotes: {
			releaseNotesUrl: 'https://www.hdd-tool.com/download.html',
		},
	});
}

function partitionEditorPageMatch(file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.hdd-tool.com/js/ipp.js',
			regex: /version:\s*"(?<version>\d+(?:\.\d+)+)"/i,
		},
		version,
		urls: [`https://www.hdd-tool.com/download/NPE_${file}.exe`],
		releaseNotes: ({ captures }) => ({
			source: 'html',
			sourceUrl: 'https://www.hdd-tool.com/version-history.html',
			regex: Anthelion.htmlRegex`<h2>Version ${captures.version}</h2>[\s\S]*?(<ul>[\s\S]*?</ul>)`,
			releaseNotesUrl: 'https://www.hdd-tool.com/download.html',
			cleanup: false,
		}),
	});
}

export default {
	'NIUBI.PartitionEditor.Enterprise': partitionEditor('enterprise'),
	'NIUBI.PartitionEditor.Free': partitionEditorPageMatch('free'),
	'NIUBI.PartitionEditor.Professional': partitionEditor('pro'),
	'NIUBI.PartitionEditor.Server': partitionEditor('server'),
	'NIUBI.PartitionEditor.Technician': partitionEditorPageMatch('technician'),
};
