// The product page states the major.minor version and its product id; the installer file name
// is pid + 3-digit product id + 2-digit major + 2-digit minor (pid0210500t.exe for pid 21, 5.0)
function product(slug: string) {
	return defineShard({
		strategy: async () => {
			const page = await fetch(`https://www.binarymark.com/products/${slug}`).then((response) =>
				response.text(),
			);
			const {
				captures: { version, major, minor },
			} = Anthelion.match(
				page,
				/Latest product version is: (?<version>(?<major>\d+)\.(?<minor>\d+))"/,
			);
			const {
				captures: { pid },
			} = Anthelion.match(page, /(?:development\?|act=\d+&)pid=(?<pid>\d+)/);
			const file = `pid${pid.padStart(3, '0')}${major.padStart(2, '0')}${minor.padStart(2, '0')}t.exe`;

			return { version, data: { file } };
		},
		urls: ({ data: { file } }) => [`https://download.binarymark.com/packages/${file}`],
	});
}

export default {
	'BinaryMark.AdvancedFileFinder': product('advanced-file-finder'),
	'BinaryMark.BatchDocs': product('bulk-document-processor'),
	'BinaryMark.BatchEncodingConverter': product('batch-encoding-converter'),
	'BinaryMark.BatchFileEncrypt': product('batch-file-encrypt'),
	'BinaryMark.BatchFileRename': product('batch-file-renamer'),
	'BinaryMark.BatchFiles': product('batch-files-processor'),
	'BinaryMark.BatchFileSplitJoin': product('batch-file-split-and-join'),
	'BinaryMark.BatchHexEditor': product('batch-hex-editor'),
	'BinaryMark.BatchRegEx': product('batch-file-regex'),
	'BinaryMark.BatchTextFileEditor': product('batch-text-editor'),
	'BinaryMark.BatchWordReplace': product('batch-word-replace'),
	'BinaryMark.ColorPickerPro': product('color-picker-pro'),
	'BinaryMark.RandomNumberGenerator': product('random-number-generator'),
	'BinaryMark.StreamingVideoDownloader': product('streaming-video-downloader'),
	'BinaryMark.TextToMp3Converter': product('text-to-mp3-converter'),
};
