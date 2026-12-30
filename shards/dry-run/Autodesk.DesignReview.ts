export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2025/ADR/C1AF4762-AE0A-3B4E-836B-D4C091BF46F8/SFX/ADR_2018_en_win_db.sfx.exe',
		'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2025/ADR/9B14DA4E-8ECB-3ED2-B089-D53122479C05/SFX/ADR_2018_deu_win_db.sfx.exe',
		'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2025/ADR/2AFFFDFC-8A52-3EDC-924E-90DEC4C56361/SFX/ADR_2018_esp_win_db.sfx.exe',
	],
});
