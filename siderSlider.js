/*
write by wuweiwei
www.cnblogs.com/wsoft
*/

var SiderSlider = function(options){
    /*
    container:DOM,
    el:DOM,
    offsetX:n,
    offsetY:n,
    side:"left|right",
    minWidth:n,
    */
    this.options = options;
    this.container = options.container;
    this.el = options.el;
    this.options.offsetX = parseInt(this.options.offsetX) ? this.options.offsetX : 0;
    this.options.offsetY = parseInt(this.options.offsetY) ? this.options.offsetY : 0;
    this.mouse = {
        x:0,
        y:0,
        isDrag:false,
        bar:null
    };

    this.createBar = ()=>{
        this.el.style.position = "relative";
        let barNode = document.createElement("div");
        barNode.style.position = "absolute";
        barNode.style.backgroundColor = "#ccc";
        barNode.style.top = "0";
        barNode.style.bottom = "0";
        barNode.style.width = "6px";
        barNode.style.cursor = "e-resize";
        if(this.options.side =="right")
        {
            barNode.style.right = this.options.offsetX + "px";
        }
        else if(this.options.side =="left")
        {
            barNode.style.left = this.options.offsetX + "px";
        }
        this.barNode = barNode;
        this.el.appendChild(barNode);
    }
    this.bindEvent = ()=>{
        let th = this;
        this.container.addEventListener("mousedown", (e)=>{
            let target;
            target = e.target;
            
            if(target == th.barNode)
            {
                this.el.style.width = (this.el.offsetWidth + 2) + "px";
                document.onselectstart = function(){return false};
                this.mouse.isDrag = true;
                this.mouse.x = e.pageX;
                this.mouse.y = e.pageY;
            }
        }, false);

        this.container.addEventListener("mouseup" , ()=>{
            this.mouse.isDrag = false;
            document.onselectstart = function(){return true};
        }, false);

        this.container.addEventListener("mousemove" , (e)=>{
            let x, gap;
            if(this.mouse.isDrag)
            {
                if(this.el.offsetWidth <= this.options.minWidth)
                {
                    return;
                }
                x = e.pageX;
                
                if(this.options.side=="right")
                {
                    gap = (x - this.mouse.x);
                }
                else
                {
                    gap = (this.mouse.x - x);
                }
                this.el.style.width = (this.el.offsetWidth + gap)+"px";
                this.mouse.x = x;
            }
        }, false);

    }

    this.createBar();
    this.bindEvent();
};

export {SiderSlider}


