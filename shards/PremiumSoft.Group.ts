function navicat(page: string, name: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.navicat.com.cn/products/navicat-for-${page}-release-note`,
			regex: new RegExp(
				String.raw`Navicat for ${name} \(Windows\) version (?<version>(?<major>\d+)\.\d+\.\d+)<`,
				'i',
			),
		},
		urls: [
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_es_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_en_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_cs_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_ct_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_id_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_jp_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_de_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_ru_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_pl_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_fr_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_kr_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_${file}_th_x64.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.navicat.com/products/navicat-for-${page}-release-note`,
		},
	});
}

function navicatBI(file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.navicat.com.cn/products/navicat-bi-release-note',
			regex: /Navicat BI \(Windows\) version (?<version>(?<major>\d+)\.\d+\.\d+)</i,
		},
		urls: [
			`https://download3.navicat.com/download/${file}{captures.major}_es_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_en_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_cs_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_ct_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_id_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_jp_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_de_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_ru_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_pl_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_fr_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_kr_x64.exe`,
			`https://download3.navicat.com/download/${file}{captures.major}_th_x64.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.navicat.com/products/navicat-bi-release-note',
		},
	});
}

function navicatDataModeler(file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.navicat.com.cn/products/navicat-data-modeler-release-note',
			regex: /Navicat Data Modeler \(Windows\) version (?<version>(?<major>\d+)\.\d+\.\d+)</i,
		},
		urls: [
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}es_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}en_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}cs_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}ct_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}id_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}jp_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}de_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}ru_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}pl_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}fr_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}kr_x64.exe`,
			`https://download3.navicat.com/download/navicatdatamodeler0{captures.major}_${file}th_x64.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.navicat.com/products/navicat-data-modeler-release-note',
		},
	});
}

function navicatPremium(file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.navicat.com.cn/products/navicat-premium-release-note',
			regex: /Navicat Premium \(Windows\) version (?<version>(?<major>\d+)\.\d+\.\d+)</i,
		},
		urls: [
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}es_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}en_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}cs_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}ct_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}id_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}jp_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}de_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}ru_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}pl_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}fr_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}kr_x64.exe`,
			`https://download3.navicat.com/download/navicat{captures.major}_premium_${file}th_x64.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.navicat.com/products/navicat-premium-release-note',
		},
	});
}

export default {
	'PremiumSoft.NavicatBI': navicatBI('navicatbi0'),
	'PremiumSoft.NavicatBIViewer': navicatBI('navicatbiviewer0'),
	'PremiumSoft.NavicatDataModeler': navicatDataModeler(''),
	'PremiumSoft.NavicatDataModelerLite': navicatDataModeler('lite_'),
	'PremiumSoft.NavicatMariaDB': navicat('mariadb', 'MariaDB', 'mariadb'),
	'PremiumSoft.NavicatMongoDB': navicat('mongodb', 'MongoDB', 'mongodb'),
	'PremiumSoft.NavicatMySQL': navicat('mysql', 'MySQL', 'mysql'),
	'PremiumSoft.NavicatOracle': navicat('oracle', 'Oracle', 'ora'),
	'PremiumSoft.NavicatPostgreSQL': navicat('postgresql', 'PostgreSQL', 'pgsql'),
	'PremiumSoft.NavicatPremium': navicatPremium(''),
	'PremiumSoft.NavicatPremiumLite': navicatPremium('lite_'),
	'PremiumSoft.NavicatRedis': navicat('redis', 'Redis', 'redis'),
	'PremiumSoft.NavicatSnowflake': navicat('snowflake', 'Snowflake', 'snowflake'),
	'PremiumSoft.NavicatSQLite': navicat('sqlite', 'SQLite', 'sqlite'),
};
