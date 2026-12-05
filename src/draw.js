// UFX.draw module: some convenience functions for invoking context methods

// The basic UFX.draw() function takes a string inspired by the SVG path string specification,
//   but with some important differences

// For a complete listing of UFX.draw tokens, please see the UFX documentation here:
// https://code.google.com/p/unifac/wiki/UFXDocumentation#UFX.draw_token_list

// Three ways to invoke the function here.
// UFX.draw(context, drawstring)
// UFX.draw.setcontext(context) ; UFX.draw(drawstring)
// UFX.draw.extend(context) ; context.draw(drawstring)

// The drawstring can also be a series of strings or values.
// UFX.draw(context, "( m 0 0 l", x, y, ") s")

"use strict"
var UFX = UFX || {}

UFX._draw = function () {
	var t = []  // Draw tokens
	function addt() {
		for (var argj = 0 ; argj < arguments.length ; ++argj) {
			var arg = arguments[argj]
			if (arg.split)
				t.push.apply(t, arg.split(" "))
			else if (arg instanceof Array)
				addt.apply(this, arg)
			else
				t.push(arg)
		}
	}
	addt.apply(this, arguments)
	var ctx = this
	function getcolor(s) {
		if (typeof s !== "string") return s
		switch (s.substr(0,3)) {
			case "cg~": return UFX._draw.congrad.apply(ctx, s.substr(3).split("~"))
			case "lg~": return UFX._draw.lingrad.apply(ctx, s.substr(3).split("~"))
			case "rg~": return UFX._draw.radgrad.apply(ctx, s.substr(3).split("~"))
			default: return s
		}
	}
	// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#reference
	for (var j = 0 ; j < t.length ; ++j) {
		switch (t[j].toLowerCase()) {
	
			// Drawing rectangles
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#drawing_rectangles
			case "cr": case "clearrect":
				this.clearRect(+t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "fr": case "fillrect":
				this.fillRect(+t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "sr": case "strokerect":
				this.strokeRect(+t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "fsr": case "fillstrokerect":
				var x = +t[++j], y = +t[++j], w = +t[++j], h = +t[++j]
				this.fillRect(x, y, w, h)
				this.strokeRect(x, y, w, h)
				break
			case "sfr": case "strokefillrect":
				var x = +t[++j], y = +t[++j], w = +t[++j], h = +t[++j]
				this.strokeRect(x, y, w, h)
				this.fillRect(x, y, w, h)
				break
			case "c0": case "clearall":
				this.clearRect(0, 0, this.canvas.width, this.canvas.height)
				break
			case "f0": case "fillall":
				this.fillRect(0, 0, this.canvas.width, this.canvas.height)
				break
	
			// Drawing text
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#drawing_text
			case "filltext": case "ft":
				this.fillText(t[++j].replace(/~/g, " "), +t[++j], +t[++j])
				break
			case "filltext0": case "ft0":
				this.fillText(t[++j].replace(/~/g, " "), 0, 0)
				break
			case "stroketext": case "st":
				this.strokeText(t[++j].replace(/~/g, " "), +t[++j], +t[++j])
				break
			case "stroketext0": case "st0":
				this.strokeText(t[++j].replace(/~/g, " "), 0, 0)
				break
			case "fillstroketext": case "fst":
				var s = t[++j].replace(/~/g, " "), x = +t[++j], y = +t[++j]
				this.fillText(s, x, y)
				this.strokeText(s, x, y)
				break
			case "fillstroketext0": case "fst0":
				var s = t[++j].replace(/~/g, " ")
				this.fillText(s, 0, 0)
				this.strokeText(s, 0, 0)
				break
			case "strokefilltext": case "sft":
				var s = t[++j].replace(/~/g, " "), x = +t[++j], y = +t[++j]
				this.strokeText(s, x, y)
				this.fillText(s, x, y)
				break
			case "strokefilltext0": case "sft0":
				var s = t[++j].replace(/~/g, " ")
				this.strokeText(s, 0, 0)
				this.fillText(s, 0, 0)
				break

			// Line styles
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#line_styles
			case "lw": case "linewidth":
				this.lineWidth = +t[++j]
				break
			case "lc": case "linecap":
				this.lineCap = t[++j]
				break
			case "lj": case "linejoin":
				this.lineJoin = t[++j]
				break
			case "miterlimit":
				this.miterLimit = +t[++j]
				break
			case "linedash":
				this.setLineDash(t[++j].split(",").map(seg => +seg))
				break
			case "linedashoffset":
				this.lineDashOffset = +t[++j]
				break

			// Text Styles
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#text_styles
			case "font":
				this.font = t[++j].replace(/~/g, " ")
				break
			case "textalign": case "ta":
				this.textAlign = t[++j]
				break
			case "textbaseline": case "tb":
				this.textBaseline = t[++j]
				break
			case "textalignbaseline": case "tab":
				this.textAlign = t[++j]
				this.textBaseline = t[++j]
				break
			case "direction":
				this.direction = t[++j]
				break
			case "letterspacing":
				this.letterSpacing = t[++j]
				break
			case "fontkerning":
				this.fontKerning = t[++j]
				break
			case "fontstretch":
				this.fontStretch = t[++j]
				break
			case "fontvariantcaps":
				this.fontVariantCaps = t[++j]
				break
			case "textrendering":
				this.textRendering = t[++j]
				break
			case "wordspacing":
				this.wordSpacing = t[++j]
				break
			case "lang":
				this.lang = t[++j]
				break
			
			// Fill and stroke styles
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#fill_and_stroke_styles
			case "fs": case "fillstyle":
				this.fillStyle = getcolor(t[++j])
				break
			case "ss": case "strokestyle":
				this.strokeStyle = getcolor(t[++j])
				break

			// Gradients and patterns: covered above in getcolor.
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#gradients_and_patterns

			// Shadows
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#shadows
			case "shadowblur": case "shb":
				this.shadowBlur = +t[++j]
				break
			case "shadowcolor": case "shc":
				this.shadowColor = getcolor(t[++j])
				break
			case "shadowoffsetx": case "shadowx": case "shx":
				this.shadowOffsetX = +t[++j]
				break
			case "shadowoffsety": case "shadowy": case "shy":
				this.shadowOffsetY = +t[++j]
				break
			case "shadowoffsetxy": case "shadowxy": case "shxy":
				this.shadowOffsetX = +t[++j]
				this.shadowOffsetY = +t[++j]
				break
			case "shadow": case "sh":
				this.shadowColor = getcolor(t[++j])
				this.shadowOffsetX = +t[++j]
				this.shadowOffsetY = +t[++j]
				this.shadowBlur = +t[++j]
				break

			// Paths
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#paths
			case "b": case "(": case "beginpath":
				this.beginPath()
				break
			case ")": case "closepath":
				this.closePath()
				break
			case "m": case "moveto":
				this.moveTo(+t[++j], +t[++j])
				break
			case "l": case "lineto":
				this.lineTo(+t[++j], +t[++j])
				break
			case "c": case "beziercurveto":
				this.bezierCurveTo(+t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "q": case "quadraticcurveto":
				this.quadraticCurveTo(+t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "a": case "arc":
				this.arc(+t[++j], +t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "aa": case "antiarc":
				this.arc(+t[++j], +t[++j], +t[++j], +t[++j], +t[++j], true)
				break
			case "arcto":
				this.arcTo(+t[++j], +t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "o": case "circle":
				this.arc(+t[++j], +t[++j], +t[++j], 0, 2*Math.PI)
				break
			case "ellipse":
				this.ellipse(+t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "aellipse": case "antiellipse":
				this.ellipse(+t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j], true)
				break
			case "rect":
				this.rect(+t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "roundrect":
				// The more complicated forms of the `radii` arg are not supported.
				// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/roundRect
				this.roundRect(+t[++j], +t[++j], +t[++j], +t[++j], +t[++j])
				break

			// Drawing paths
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#drawing_paths
			case "f": case "fill":
				this.fill()
				break
			case "s": case "stroke":
				this.stroke()
				break
			case "clip":
				this.clip()
				break

			// Transformations
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#transformations
			case "r": case "rotate":
				this.rotate(+t[++j])
				break
			case "z": case "scale":
				this.scale(+t[++j], +t[++j])
				break
			case "zx": case "xscale":
				this.scale(+t[++j], 1)
				break
			case "zy": case "yscale":
				this.scale(1, +t[++j])
				break
			case "z2": case "scale2":
				var scale = +t[++j]
				this.scale(scale, scale)
				break
			case "hflip":
				this.scale(-1, 1)
				break
			case "vflip":
				this.scale(1, -1)
				break
			case "t": case "translate":
				this.translate(+t[++j], +t[++j])
				break
			case "x": case "transform":
				this.transform(+t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "settransform":
				this.setTransform(+t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j])
				break
			case "xshear":
				this.transform(1, 0, +t[++j], 1, 0, 0)
				break
			case "yshear":
				this.transform(1, +t[++j], 0, 1, 0, 0)
				break

			// Compositing
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#compositing
			case "al": case "alpha": case "globalalpha":
				this.globalAlpha = +t[++j]
				break
			case "gco": case "globalcompositeoperation":
				this.globalCompositeOperation = t[++j]
				break

			// Drawing images
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#drawing_images
			case "drawimage":
				this.drawImage(t[++j], +t[++j], +t[++j])
				break
			case "drawimage0":
				this.drawImage(t[++j], 0, 0)
				break
			case "drawsubimage":
				this.drawImage(t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j], +t[++j])
				break

			// Image smoothing
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#image_smoothing
			case "enableimagesmoothing":
				this.imageSmoothingEnabled = true
				break
			case "disableimagesmoothing":
				this.imageSmoothingEnabled = false
				break
			case "imagesmoothingquality":
				this.imageSmoothingEnabled = t[++j]
				break

			// The canvas state
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#the_canvas_state
			case "[": case "save":
				this.save()
				break
			case "]": case "restore":
				this.restore()
				break
			case "reset":
				this.reset()
				break

			// Filters
			// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D#filters
			case "filter":
				this.filter = t[++j]
				break

			// Deprecated: prefer `rect`
			case "tr": case "tracerect":
				var x = +t[++j], y = +t[++j], w = +t[++j], h = +t[++j]
				this.beginPath()
				this.moveTo(x, y)
				this.lineTo(x+w, y)
				this.lineTo(x+w, y+h)
				this.lineTo(x, y+h)
				this.closePath()
				break
			// Deprecated: prefer `roundrect`
			case "rr": case "roundedrect":
				var x = +t[++j], y = +t[++j], w = +t[++j], h = +t[++j], r = +t[++j]
				this.beginPath()
				this.moveTo(x+r, y)
				this.arcTo(x+w, y, x+w, y+h, r)
				this.arcTo(x+w, y+h, x, y+h, r)
				this.arcTo(x, y+h, x, y, r)
				this.arcTo(x, y, x+w, y, r)
				this.closePath()
				break
			default:
				throw "Unrecognized draw token " + t[j]
		
		}
	}
}
UFX._draw.circle = function (x, y, r, fs, ss, lw) {
	this.save()
	this.beginPath()
	this.arc(x, y, r, 0, 2*Math.PI)
	if (fs) {
		this.fillStyle = fs
		this.fill()
	}
	if (ss || lw) {
		if (ss) this.strokeStyle = ss
		if (lw) this.lineWidth = lw
		this.stroke()
	}
	this.restore()
}
UFX._draw.congrad = function (a0, x, y) {
	var grad = this.createConicGradient(+a0, x, y)
	for (var j = 3 ; j < arguments.length ; j += 2) {
		grad.addColorStop(+arguments[j], arguments[j+1])
	}
	return grad
}
UFX._draw.lingrad = function (x0, y0, x1, y1) {
	var grad = this.createLinearGradient(+x0, +y0, +x1, +y1)
	for (var j = 4 ; j < arguments.length ; j += 2) {
		grad.addColorStop(+arguments[j], arguments[j+1])
	}
	return grad
}
UFX._draw.radgrad = function (x0, y0, r0, x1, y1, r1) {
	var grad = this.createRadialGradient(+x0, +y0, +r0, +x1, +y1, +r1)
	for (var j = 6 ; j < arguments.length ; j += 2) {
		grad.addColorStop(+arguments[j], arguments[j+1])
	}
	return grad
}
UFX._draw.text = function (text, pos, fontsize, fontname, opts) {
	opts = opts || {}
	this.save()
	this.miterLimit = 0.1
	this.translate(pos[0], pos[1])
	var italic = opts.italic == true ? "italic" : (opts.italic || "")
	if (italic) italic += " "
	var bold = opts.bold === true ? "bold" : (opts.bold || "")
	if (bold) bold += " "
	this.font = italic + bold + fontsize + "px " + "'" + fontname + "'"
	if (opts.tab) {
		var tab = opts.tab.split(" ")
		this.textAlign = tab[0]
		this.textBaseline = tab[1]
	}
	if (opts.align) this.textAlign = opts.align
	if (opts.baseline) this.textBaseline = opts.baseline
	var dy = {
		top: 0,
		hanging: 0,
		middle: 0.5,
		bottom: 1,
		ideographic: 1,
		alphabetic: 1,
	}[this.textBaseline] || 0
	var texts = UFX.gltext._split(this, text, opts.width)
	var lineheight = fontsize * ("lineheight" in opts ? opts.lineheight : 1)
	if (opts.angle) this.rotate(opts.angle)
	if (dy) this.translate(0, -dy * lineheight * (texts.length - 1))
	var stroke = opts.stroke || "owidth" in opts, fill = opts.fill !== null
	if (fill) this.fillStyle = opts.fill === true ? "white" : opts.fill
	if (stroke) {
		if (opts.stroke) this.strokeStyle = opts.stroke
		this.lineWidth = ("owidth" in opts ? opts.owidth : 1) * fontsize / 12
	}
	var shadow = opts.shadow || ["black", 0, 0, 0]
	if (shadow == ["black", 0, 0, 0]) shadow = null
	if (shadow) {
		shadow[1] *= fontsize / 18
		shadow[2] *= fontsize / 18
		shadow[3] *= fontsize / 18
	}
	if (opts.shade) {
		var a = Math.min((opts.shade === true ? 1 : opts.shade) * 0.1, 1)
		var color0, color1
		if (a > 0) {
			color1 = "rgba(0,0,0," + a + ")"
			color0 = "rgba(255,255,255," + a + ")"
		} else {
			a = -a
			color0 = "rgba(0,0,0," + a + ")"
			color1 = "rgba(255,255,255," + a + ")"
		}
		var h1 = {
			top: 0.9,
			middle: 0.35,
			bottom: -0.25,
			alphabetic: 0,
			hanging: 0.7,
			ideographic: -0.25,
		}[this.textBaseline] || 0
		var h0 = h1 - 0.5
		var shadegradient = UFX.draw.lingrad(this, 0, h0 * fontsize, 0, h1 * fontsize, 0, color0, 1, color1)
	}
	for (var j = 0 ; j < texts.length ; ++j) {
		var t = texts[j]
		if (stroke) this.strokeText(t, 0, 0)
		if (fill) {
			this.save()
			if (shadow) {
				this.shadowColor = shadow[0]
				this.shadowOffsetX = shadow[1]
				this.shadowOffsetY = shadow[2]
				this.shadowBlur = shadow[3]
			}
			this.fillText(t, 0, 0)
			this.restore()
		}
		if (opts.shade) {
			this.save()
			this.fillStyle = shadegradient
			this.fillText(t, 0, 0)
			this.restore()
		}
		this.translate(0, lineheight)
	}
	this.restore()
}


UFX.draw = function (context) {
	if (context.beginPath) {
		return UFX._draw.apply(context, Array.prototype.slice.call(arguments, 1))
	} else if (UFX.draw._context) {
		return UFX._draw.apply(UFX.draw._context, arguments)
	} else {
		throw "UFX.draw must be called with context as first argument"
	}
}
for (var mname in UFX._draw) {
	UFX.draw[mname] = (function (method, mname) {
		return function (context) {
			if (context.beginPath) {
				return method.apply(context, Array.prototype.slice.call(arguments, 1))
			} else {
				if (!UFX.draw._context) UFX.draw._context = document.createElement("canvas").getContext("2d")
				return method.apply(UFX.draw._context, arguments)
			}
		}
	})(UFX._draw[mname], mname)
}
UFX.draw.setcontext = function (context) {
	UFX.draw._context = context
}
UFX.draw.image = function (width, height, ...commands) {
	let canvas = new OffscreenCanvas(width, height)
	UFX.draw(canvas.getContext("2d"), ...commands)
	return canvas
}

// Wow this is really inelegant. Is there any better way to do this? I should ask on SO sometime.
UFX.draw.extend = function(context) {
	context.draw = function () { UFX._draw.apply(context, arguments) }
	for (var mname in UFX._draw) {
		context.draw[mname] = (function (method) {
			return function () { return method.apply(context, arguments) }
		})(UFX._draw[mname])
	}
}





