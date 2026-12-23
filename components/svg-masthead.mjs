/**
 * 公众号开篇动态品牌头栏（shxuk-vi Motion Signature v1.0）
 *
 * 读取 assets/masthead.svg（纯原生 SVG + SMIL，零 JS / 零 CSS keyframes），
 * 并用抗微信清洗的 <section> 容器包裹。
 * 必须在 juice.inlineContent 之后注入，防止 HTML 解析器把 SVG 驼峰属性小写化。
 */
import fs from "node:fs";
import path from "node:path";

const MASTHEAD_SVG_PATH = path.resolve(import.meta.dirname, "..", "assets", "masthead.svg");

let cachedSvg = null;

function loadMastheadSvg() {
	if (cachedSvg !== null) return cachedSvg;
	if (!fs.existsSync(MASTHEAD_SVG_PATH)) return "";
	const raw = fs.readFileSync(MASTHEAD_SVG_PATH, "utf8").trim();
	// 去除注释与多余缩进换行，减小体积同时保持所有 SMIL 驼峰标签/属性原样
	cachedSvg = raw.replace(/<!--[\s\S]*?-->/g, "").replace(/>\s+</g, "><");
	return cachedSvg;
}

export function renderSvgMasthead() {
	if (process.env.WECHAT_MASTHEAD === "0") return "";
	const svg = loadMastheadSvg();
	if (!svg) return "";
	return `<section class="wx-masthead" style="margin:0 0 20px;border:1px solid #DCD9D0;background:#F7F6F2;line-height:0;overflow:hidden;">${svg}</section>`;
}
