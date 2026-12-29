export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://file.cdn.minimax.io/public/minimax-agent-prod/release/latest.yml',
	},
	urls: [
		'https://file.cdn.minimax.io/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%20{version}-x64.exe',
		'https://file.cdn.minimax.io/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%20{version}-arm64.exe',
		'https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%20{version}-x64.exe',
		'https://filecdn.minimax.chat/public/minimax-agent-prod/release/MiniMax%20Code%20Setup%20{version}-arm64.exe',
	],
});
