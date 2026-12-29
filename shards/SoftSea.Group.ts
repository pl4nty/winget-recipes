function softSea(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.softsea.com/software/${page}.html`,
			regex: /<li>Version: (\d+(?:[.-]\d+)*)<\/li>/i,
		},
		urls: [`https://file1.softsea.com/get.php?file=${file}`],
	});
}

function softSeaPageMatch(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.softsea.com/software/${page}.html`,
			regex: /<li>Version: (\d+(?:\.\d+)+)<\/li>/i,
		},
		urls: [`https://file1.softsea.com/get.php?file=${file}_setup.exe`],
	});
}

export default {
	'SoftSea.AMRPlayer': softSea('AMR-Player', 'amrplayer_setup.exe'),
	'SoftSea.BackupThunderbird': softSea('Backup-Thunderbird', 'backupthunderbird_setup.exe'),
	'SoftSea.BIKPlayer': softSea('BIK-Player', 'bikplayersetup.exe'),
	'SoftSea.CBRReader': softSea('CBR-Reader', 'cbrreader_setup.exe'),
	'SoftSea.CDDVDLabelMaker': softSea('CD-DVD-Label-Maker', 'cd_dvd_label_maker_setup.exe'),
	'SoftSea.ChecksumCalculator': softSea('Checksum-Calculator', 'checksumcalculator_setup.exe'),
	'SoftSea.CHMViewer': softSea('CHM-Viewer', 'chmviewer_setup.exe'),
	'SoftSea.CR2Converter': softSea('CR2-Converter', 'cr2converter_setup.exe'),
	'SoftSea.CSVtovCard': softSea('CSV-to-vCard', 'csvtovcard_setup.exe'),
	'SoftSea.CSVViewer': softSea('CSV-Viewer', 'csvviewer_setup.exe'),
	'SoftSea.DDSConverter': softSea('DDS-Converter', 'ddsconverter_setup.exe'),
	'SoftSea.DirectXVersionChecker': softSea(
		'DirectX-Version-Checker',
		'directxversionchecker_setup.exe',
	),
	'SoftSea.DjVuConverter': softSea('DjVu-Converter', 'djvuconverter_setup.exe'),
	'SoftSea.DjVuViewer': softSea('DjVu-Viewer', 'djvuviewer_setup.exe'),
	'SoftSea.DocxReader': softSea('Docx-Reader', 'docxreader_setup.exe'),
	'SoftSea.DVDtoISO': softSea('DVD-to-ISO', 'dvdtoiso_setup.exe'),
	'SoftSea.DXFViewer': softSea('DXF-Viewer', 'dxfviewer_setup.exe'),
	'SoftSea.EPSFileViewer': softSea('EPS-File-Viewer', 'epsfileviewer_setup.exe'),
	'SoftSea.EPUBFileReader': softSea('EPUB-File-Reader', 'epubfilereader.zip'),
	'SoftSea.ExifDataViewer': softSea('Exif-Data-Viewer', 'exifdataviewer_setup.exe'),
	'SoftSea.FreeISOBurner': softSea('Free-ISO-Burner', 'FreeISOBurner.exe'),
	'SoftSea.FreeMKVPlayer': softSea('Free-MKV-Player', 'freemkvplayer_setup.exe'),
	'SoftSea.FreePDFCompressor': softSea('Free-PDF-Compressor', 'freepdfcompressor_setup.exe'),
	'SoftSea.FreeVideoCompressor': softSea('Free-Video-Compressor', 'freevideocompressor_setup.exe'),
	'SoftSea.FreeVideoCutter': softSea('Free-Video-Cutter', 'freevideocutter_setup.exe'),
	'SoftSea.FreeVideoJoiner': softSea('Free-Video-Joiner', 'freevideojoinersetup.exe'),
	'SoftSea.H264Encoder': softSea('H-264-Encoder', 'h264encoder_setup.exe'),
	'SoftSea.ID3TagEditor': softSeaPageMatch('ID3-Tag-Editor', 'id3tageditor'),
	'SoftSea.IMGtoISO': softSea('IMG-to-ISO', 'imgtoiso_setup.exe'),
	'SoftSea.ISOCompressor': softSea('ISO-Compressor', 'isocompressor_setup.exe'),
	'SoftSea.ISODisk': softSeaPageMatch('ISODisk', 'isodisk'),
	'SoftSea.ISOOpener': softSea('ISO-Opener', 'isoopener_setup.exe'),
	'SoftSea.ISOtoUSB': softSea('ISO-to-USB', 'isotousb_setup.exe'),
	'SoftSea.ISOtoWBFS': softSea('ISO-to-WBFS', 'isotowbfs_setup.exe'),
	'SoftSea.MD5Calculator': softSea('MD5-Calculator', 'md5calculator_setup.exe'),
	'SoftSea.MDFtoISO': softSea('MDF-to-ISO', 'mdftoiso_setup.exe'),
	'SoftSea.MobiFileReader': softSea('Mobi-File-Reader', 'mobifilereader_setup.exe'),
	'SoftSea.NEFtoJPG': softSea('NEF-to-JPG', 'neftojpg_setup.exe'),
	'SoftSea.PCScreenCapture': softSea('PC-Screen-Capture', 'pcscreencapture.exe'),
	'SoftSea.PCShredder': softSea('PC-Shredder', 'PCShredder.exe'),
	'SoftSea.PDFCutter': softSea('PDF-Cutter', 'pdfcutter_setup.exe'),
	'SoftSea.RARFileExtractor': softSea('RAR-File-Extractor', 'rarfileextractor_setup.exe'),
	'SoftSea.ReducePDFSize': softSeaPageMatch('Reduce-PDF-Size', 'reducepdfsize'),
	'SoftSea.SWFFilePlayer': softSea('SWF-File-Player', 'swffileplayer_setup.exe'),
	'SoftSea.UIFtoISO': softSeaPageMatch('UIF-to-ISO', 'uiftoiso'),
	'SoftSea.UTMConverter': softSeaPageMatch('UTM-Converter', 'utmconverter'),
	'SoftSea.WBFStoISO': softSeaPageMatch('WBFS-to-ISO', 'wbfstoiso'),
};
