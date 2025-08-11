/*! Social Likes v3.1.2 by Artem Sapegin - http://sapegin.github.com/social-likes - Licensed MIT */
!function(a){"function"==typeof define&&define.amd?define(["jquery"],a):a(jQuery)}(function(a,b){"use strict";function c(a,b){this.container=a,this.options=b,this.init()}function d(b,c){this.widget=b,this.options=a.extend({},c),this.detectService(),this.service&&this.init()}function e(a){function b(a,b){return b.toUpper()}var c={},d=a.data();for(var e in d){var f=d[e];"yes"===f?f=!0:"no"===f&&(f=!1),c[e.replace(/-(\w)/g,b)]=f}return c}function f(a,b){return g(a,b,encodeURIComponent)}function g(a,b,c){return a.replace(/\{([^}]+)\}/g,function(a,d){return d in b?c?c(b[d]):b[d]:a})}function h(a,b){var c=l+a;return c+" "+c+"_"+b}function i(b,c){function d(g){"keydown"===g.type&&27!==g.which||a(g.target).closest(b).length||(b.removeClass(m),e.off(f,d),a.isFunction(c)&&c())}var e=a(document),f="click touchstart keydown";e.on(f,d)}function j(a){var b=10;if(document.documentElement.getBoundingClientRect){var c=parseInt(a.css("left"),10),d=parseInt(a.css("top"),10),e=a[0].getBoundingClientRect();e.left<b?a.css("left",b-e.left+c):e.right>window.innerWidth-b&&a.css("left",window.innerWidth-e.right-b+c),e.top<b?a.css("top",b-e.top+d):e.bottom>window.innerHeight-b&&a.css("top",window.innerHeight-e.bottom-b+d)}a.addClass(m)}var k="social-likes",l=k+"__",m=k+"_opened",n="https:"===location.protocol?"https:":"http:",o={facebook:{counterUrl:"https://graph.facebook.com/?id={url}",convertNumber:function(a){return a.share.share_count},popupUrl:"https://www.facebook.com/sharer/sharer.php?u={url}",popupWidth:600,popupHeight:359},twitter:{counters:!1,popupUrl:"https://twitter.com/intent/tweet?url={url}&text={title}",popupWidth:600,popupHeight:250,click:function(){return/[.?:\-–—]\s*$/.test(this.options.title)||(this.options.title+=":"),!0}},mailru:{counterUrl:n+"//connect.mail.ru/share_count?url_list={url}&callback=1&func=?",convertNumber:function(a){for(var b in a)if(a.hasOwnProperty(b))return a[b].shares},popupUrl:"https://connect.mail.ru/share?share_url={url}&title={title}",popupWidth:492,popupHeight:500},vkontakte:{counterUrl:"https://vk.com/share.php?act=count&url={url}&index={index}",counter:function(b,c){var d=o.vkontakte;d._||(d._=[],window.VK||(window.VK={}),window.VK.Share={count:function(a,b){d._[a].resolve(b)}});var e=d._.length;d._.push(c),a.getScript(f(b,{index:e})).fail(c.reject)},popupUrl:"https://vk.com/share.php?url={url}&title={title}",popupWidth:655,popupHeight:450},odnoklassniki:{counterUrl:n+"//connect.ok.ru/dk?st.cmd=extLike&ref={url}&uid={index}",counter:function(b,c){var d=o.odnoklassniki;d._||(d._=[],window.ODKL||(window.ODKL={}),window.ODKL.updateCount=function(a,b){d._[a].resolve(b)});var e=d._.length;d._.push(c),a.getScript(f(b,{index:e})).fail(c.reject)},popupUrl:"https://connect.ok.ru/dk?st.cmd=WidgetSharePreview&service=odnoklassniki&st.shareUrl={url}",popupWidth:580,popupHeight:336},plusone:{counterUrl:n+"//share.yandex.ru/gpp.xml?url={url}&callback=?",convertNumber:function(a){return parseInt(a.replace(/\D/g,""),10)},popupUrl:"https://plus.google.com/share?url={url}",popupWidth:500,popupHeight:550},pinterest:{counterUrl:n+"//api.pinterest.com/v1/urls/count.json?url={url}&callback=?",convertNumber:function(a){return a.count},popupUrl:"https://pinterest.com/pin/create/button/?url={url}&description={title}",popupWidth:740,popupHeight:550}},p={promises:{},fetch:function(b,c,d){p.promises[b]||(p.promises[b]={});var e=p.promises[b];if(!d.forceUpdate&&e[c])return e[c];var g=a.extend({},o[b],d),h=a.Deferred(),i=g.counterUrl&&f(g.counterUrl,{url:c});return i&&a.isFunction(g.counter)?g.counter(i,h):g.counterUrl?a.getJSON(i).done(function(b){try{var c=b;a.isFunction(g.convertNumber)&&(c=g.convertNumber(b)),h.resolve(c)}catch(a){h.reject()}}).fail(h.reject):h.reject(),e[c]=h.promise(),e[c]}};a.fn.socialLikes=function(b){return this.each(function(){var d=a(this),f=d.data(k);f?a.isPlainObject(b)&&f.update(b):(f=new c(d,a.extend({},a.fn.socialLikes.defaults,b,e(d))),d.data(k,f))})},a.fn.socialLikes.defaults={url:window.location.href.replace(window.location.hash,""),title:document.title,counters:!0,zeroes:!1,wait:500,timeout:1e4,popupCheckInterval:500,singleTitle:"Share"},c.prototype={init:function(){this.container.addClass(k),this.single=this.container.hasClass(k+"_single"),this.initUserButtons(),this.countersLeft=0,this.number=0,this.container.on("counter."+k,a.proxy(this.updateCounter,this));var b=this.container.children();this.makeSingleButton(),this.buttons=[],b.each(a.proxy(function(b,c){var e=new d(a(c),this.options);this.buttons.push(e),e.options.counterUrl&&this.countersLeft++},this)),this.options.counters?(this.timer=setTimeout(a.proxy(this.appear,this),this.options.wait),this.timeout=setTimeout(a.proxy(this.ready,this,!0),this.options.timeout)):this.appear()},initUserButtons:function(){!this.userButtonInited&&window.socialLikesButtons&&a.extend(!0,o,socialLikesButtons),this.userButtonInited=!0},makeSingleButton:function(){if(this.single){var b=this.container;b.addClass(k+"_vertical"),b.wrap(a("<div>",{class:k+"_single-w"})),b.wrapInner(a("<div>",{class:k+"__single-container"}));var c=b.parent(),d=a("<div>",{class:h("widget","single")}),e=a(g('<div class="{buttonCls}"><span class="{iconCls}"></span>{title}</div>',{buttonCls:h("button","single"),iconCls:h("icon","single"),title:this.options.singleTitle}));d.append(e),c.append(d),d.on("click",function(){var a=k+"__widget_active";return d.toggleClass(a),d.hasClass(a)?(b.css({left:-(b.width()-d.width())/2,top:-b.height()}),j(b),i(b,function(){d.removeClass(a)})):b.removeClass(m),!1}),this.widget=d}},update:function(b){if(b.forceUpdate||b.url!==this.options.url){this.number=0,this.countersLeft=this.buttons.length,this.widget&&this.widget.find("."+k+"__counter").remove(),a.extend(this.options,b);for(var c=0;c<this.buttons.length;c++)this.buttons[c].update(b)}},updateCounter:function(a,b,c){c=c||0,(c||this.options.zeroes)&&(this.number+=c,this.single&&this.getCounterElem().text(this.number)),this.countersLeft--,0===this.countersLeft&&(this.appear(),this.ready())},appear:function(){this.container.addClass(k+"_visible")},ready:function(a){this.timeout&&clearTimeout(this.timeout),this.container.addClass(k+"_ready"),a||this.container.trigger("ready."+k,this.number)},getCounterElem:function(){var b=this.widget.find("."+l+"counter_single");return b.length||(b=a("<span>",{class:h("counter","single")}),this.widget.append(b)),b}},d.prototype={init:function(){this.detectParams(),this.initHtml(),setTimeout(a.proxy(this.initCounter,this),0)},update:function(b){a.extend(this.options,{forceUpdate:!1},b),this.widget.find("."+k+"__counter").remove(),this.initCounter()},detectService:function(){var b=this.widget.data("service");if(!b){for(var c=this.widget[0],d=c.classList||c.className.split(" "),e=0;e<d.length;e++){var f=d[e];if(o[f]){b=f;break}}if(!b)return}this.service=b,a.extend(this.options,o[b])},detectParams:function(){var a=this.widget.data();if(a.counter){var b=parseInt(a.counter,10);isNaN(b)?this.options.counterUrl=a.counter:this.options.counterNumber=b}a.title&&(this.options.title=a.title),a.url&&(this.options.url=a.url)},initHtml:function(){var b=this.options,c=this.widget,d=c.find("a");d.length&&this.cloneDataAttrs(d,c);var e=a("<span>",{class:this.getElementClassNames("button"),html:c.html()});if(b.clickUrl){var g=f(b.clickUrl,{url:b.url,title:b.title}),h=a("<a>",{href:g});this.cloneDataAttrs(c,h),c.replaceWith(h),this.widget=c=h}else c.on("click",a.proxy(this.click,this));c.removeClass(this.service),c.addClass(this.getElementClassNames("widget")),e.prepend(a("<span>",{class:this.getElementClassNames("icon")})),c.empty().append(e),this.button=e},initCounter:function(){if(this.options.counters)if(this.options.counterNumber)this.updateCounter(this.options.counterNumber);else{var b={counterUrl:this.options.counterUrl,forceUpdate:this.options.forceUpdate};p.fetch(this.service,this.options.url,b).always(a.proxy(this.updateCounter,this))}},cloneDataAttrs:function(a,b){var c=a.data();for(var d in c)c.hasOwnProperty(d)&&b.data(d,c[d])},getElementClassNames:function(a){return h(a,this.service)},updateCounter:function(b){b=parseInt(b,10)||0;var c={class:this.getElementClassNames("counter"),text:b};b||this.options.zeroes||(c.class+=" "+k+"__counter_empty",c.text="");var d=a("<span>",c);this.widget.append(d),this.widget.trigger("counter."+k,[this.service,b])},click:function(b){var c=this.options,d=!0;if(a.isFunction(c.click)&&(d=c.click.call(this,b)),d){var e=f(c.popupUrl,{url:c.url,title:c.title});e=this.addAdditionalParamsToUrl(e),this.openPopup(e,{width:c.popupWidth,height:c.popupHeight})}return!1},addAdditionalParamsToUrl:function(b){var c=a.param(a.extend(this.widget.data(),this.options.data));if(a.isEmptyObject(c))return b;var d=b.indexOf("?")===-1?"?":"&";return b+d+c},openPopup:function(c,d){var e=window.screenLeft!==b?window.screenLeft:screen.left,f=window.screenTop!==b?window.screenTop:screen.top,g=window.innerWidth?window.innerWidth:document.documentElement.clientWidth?document.documentElement.clientWidth:screen.width,h=window.innerHeight?window.innerHeight:document.documentElement.clientHeight?document.documentElement.clientHeight:screen.height,i=Math.round(g/2-d.width/2)+e,j=0;h>d.height&&(j=Math.round(h/3-d.height/2)+f);var l=window.open(c,"sl_"+this.service,"left="+i+",top="+j+",width="+d.width+",height="+d.height+",personalbar=0,toolbar=0,scrollbars=1,resizable=1");if(l){l.focus(),this.widget.trigger("popup_opened."+k,[this.service,l]);var m=setInterval(a.proxy(function(){l.closed&&(clearInterval(m),this.widget.trigger("popup_closed."+k,this.service))},this),this.options.popupCheckInterval)}else location.href=c}},a(function(){a("."+k).socialLikes()})});
$(function(){
    $(".phone").mask("+7 (999) 999-9999", {placeholder:"+7 (___) ___-____"});
    $(document).on('click', ".serv li", function(){
        $(this).siblings("li").find(".serv_inner").slideUp();
        $(this).find(".serv_inner").slideToggle("slow");
    });
})

$(function(){
    $(window).load(function() {
        $(".filter-image-btn").click(function () {
            $(".filtrs").toggleClass("active");
            $(".filter-image-btn").toggleClass("active");
        });
    });
 /*   $('ul.how-acts li')
        .hide()
        .filter(':lt(15)')
        .show();
    $('ul.from-what li')
        .hide()
        .filter(':lt(15)')
        .show();
    $('ul.for-what li')
        .hide()
        .filter(':lt(15)')
        .show();*/
    $(document).on("click", ".more", function () {
        if ($(this).hasClass("clicked")){
            $(this).parents(".pharm_tags_cols").find("li")
                .hide()
                .filter(':lt(15)')
                .show();
            $(this).parents(".pharm_tags_cols").find(".more").text(_lang['hide']).removeClass("clicked");
        } else{
            $(this).parents(".pharm_tags_cols").find("li").show();
            $(this).parents(".pharm_tags_cols").find(".more").text(_lang['svernut']).addClass("clicked");
        }
    });

    $(document).on("click", ".special-more", function () {
        if ($(this).hasClass("clicked")){
            $(this).parents(".container").find(".wrapper").css({"height":"165px"});
            $(this).text(_lang['hide']).removeClass("clicked");
        } else{
            console.log("clicked");
            $(this).parents(".container").find(".wrapper").css({"height":"auto"});
            $(this).text(_lang['svernut']).addClass("clicked");
        }
    });


});
form_submit = false;
$(document).ready(function() {
    $('.popup-gallery').magnificPopup({
        delegate: 'a',
        type: 'image',
        tLoading: 'Loading image #%curr%...',
        mainClass: 'mfp-img-mobile',
        gallery: {
            enabled: true,
            navigateByImgClick: true,
            preload: [0,1] // Will preload 0 - before current, and 1 after the current image
        },
        image: {
            tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
            titleSrc: function(item) {
                return item.el.attr('title');
            }
        }
    });
});
$(document).ready(function () {
/*    $('select, input:checkbox, input:radio, input:file').styler();*/
    $('select, input:file').styler();

    $.ratePicker("[data-stars]", {
        max:5,
        rgbOn:"#94ba41",
        rgbOff:"#dddddd",
        rgbSelection:"#94ba41"
    });
});
$(function(){
    $(document).on('click', '.comments-form__rate-wrapper label', function () {
        var $this = $(this);
        /*var r=$(this).find('input').val();
         $("#r_rate").val(r);*/
        $this.parent().find('> .active').removeClass('active');
        $this.addClass('active');

    })

/*    if(USER_ID)form_submit=true;*/
    $(document).on("submit", 'form', function(){
        var that=$(this);
        if($(this).find(".private_captcha").length)
        {
            if ( form_submit ) {
                return true;
            } else {
                $.get("ajax/check_captcha.php", that.serialize(), function(data){
                    if(data=="ok")
                    {
                        form_submit = true;
                        that.submit();
                    }else{
                        that.find(".private_captcha").html(data);
                    }
                });
                return false;
            }

        }else if(!form_submit){
            form_submit = true;
            that.submit();
            // return false;
        }
    });
});
function RenewCaptcha(form)
{
    var f=$(form);
    if(f.find(".private_captcha").length)
    {

        $.get(SITE_DIR+"ajax/check_captcha.php?action=renew", {}, function(data){

            f.find(".private_captcha").html(data);
            form_submit = false;
        });
    }
}
function InitCaptcha(id)
{
    setTimeout(function(){
        mysitekey = '6Ld2Jh0UAAAAAKI05wcf8IX6vCxSh2WrYsMcQH_x';
        if($(id).length){
            grecaptcha.render('recaptcha'+id, {
                'sitekey' : mysitekey
            });
        }
    }, 2000)

}
$(function(){
    $(document).on('click', ".tabs-switch-head li", function(){
        var text=$(this).text();
        var par=$(this).parents(".tabs-switch-head");
        var span=par.find("span");
        var index=$(this).index();
        $(this).siblings("li").removeClass("active");
        $(this).addClass("active");
        span.text(text);
            span.animate({"left":$(this).position().left}, 500, function(){
                $(".tabs-switch-cont li:eq("+index+")").fadeIn().siblings("li").hide();
            });
    });
})

function ShowMessage(str, type) {
    if(type==404)
        $("#messBody").html("<div class='alert alert-danger' role='alert'>"+str+"</div>");
    else
        $("#messBody").html("<div class='alert alert-success' role='alert'>"+str+"</div>");
    $("#myMess").modal("show");
}
function ShowPhone(el, id)
{

        var clinic_id=id;
        var phone_number=$(el).prev().data('phone');
        var name = $("h1:first").text();
        var text = 'clinic_id_' + clinic_id + ':' + name;
        $(el).prev('a').html(phone_number);
        $(el).hide();

        //alert(text + '---------------');

        _gaq.push(['_trackEvent', 'phones', 'show', text]);

        var goalParams = {
            text
        };
        // yaCounterKey - определяется в шаблоне main.php
        window.yaCounterKey.reachGoal('phones', goalParams); return true;
        /*var token=$('#hidden-token').val();$.ajax({url:'/Phone/AddView/',data:{clinic_id:clinic_id,YII_CSRF_TOKEN:token},type:'POST',success:function(response){}});*/
}
function DoClone(el, cl)
{
    $d=$(cl+":first").clone();
    $d.find("select").val(0);
    $d.find("input, textarea").val("");
    $d.find(".clbtn").show();
    $d.find(".clbtn2").show();
    $(el).before($d);
}
$(function(){
    $(".clbtn:first").hide();
    $(".clbtn2:first").hide();
    Inferno($("#SEL_IBLOCK_SECTION"), $("#SEL_IBLOCK_SECTION1"));
    Inferno($("#SEL_IBLOCK_SECTION1"), $("#SEL_IBLOCK_SECTION2"));
    Inferno($("#SEL_IBLOCK_SECTION"), $("#SEL_METRO"));

    $("#SEL_IBLOCK_SECTION").change(function(){
        Inferno($("#SEL_IBLOCK_SECTION"), $("#SEL_METRO"));
    });
});

function Inferno(a, b)
{

    b.parents("tr:first").show();
    if(a.val())
    {
        if($.isArray(a.val()))
        {
            /*if(b.val() && b.find("option[value='"+b.val()+"']").attr("class")!="parent_s_"+a.val())
             {
             b.val("");
             }*/
            b.find("option").show();
            $(".showno").removeClass("showno");
            for(var i in a.val())
            {
                var idd=a.val()[i];
                b.find("option.parent_s_"+idd).addClass("showno");
            }
            if(b.find(".showno").length)
            {
                b.find("option:not(.showno)").hide();
            }else{
                b.find("option").hide();
            }
            $(".showno").removeClass("showno");
            b.find("option").each(function(){
                if($(this).is("option:selected"))
                {
                    if(!$(this).is(":visible"))
                    {
                        $(this).attr("selected", false);
                        $(this).prop("selected", false);
                    }
                }
            });

            b.find("option[value='']").show();
        }else{
            if(b.val() && b.find("option[value='"+b.val()+"']").attr("class")!="parent_s_"+a.val())
            {
                b.val("");
            }
            b.find("option").show();
            if(b.find("option.parent_s_"+a.val()).length){
                b.find("option").not(".parent_s_"+a.val()).hide();
            }else{
                b.find("option").hide();
            }
            b.find("option[value='']").show();
        }


    }else{
         b.val("");
        b.find("option").hide();
    }
    if(!b.find("option:visible").length){
        b.parents("tr:first").hide();
    }else{
        if(b.attr("multiple")=="multiple")
        {
            c=b.find("option:visible").length;
            if(c>5){b.attr("size", 5)}else{b.attr("size", c)}
        }
    }

    b.trigger("change");
    if(!a.hasClass("inited")){
        a.addClass("inited");
        a.change(function(){
            //console.log("--"+a.attr("id"));
            //console.log("--"+b.attr("id"));
            Inferno(a, b)
        });

    }





}
function setClick()
{
    if(myMap.geoObjects)
    {
        myMap.geoObjects.each(function (geoObject) {
            geoObject.options.set({preset: 'twirl#redStretchyIcon'});
        });
    }
}
var myMap={};
var lastPlaceMark=false;
function MapFunctionHandler(options)
{

    $(function(){
        $(document).on("change", options.address_input, function(){
            var that=$(this);
            myMap=window.GLOBAL_arMapObjects['map_yandex_POSITION_'+options.location_id];
            if(!myMap) return false;
            /* myMap.events.remove('dblclick', window.setPointValue_map_yandex_LOCATION_103);
             myMap.events.add('dblclick', window.setPointValue_map_yandex_LOCATION_103);*/
            myMap.events.remove('click', window.setDefaultPreset_map_yandex_POSITION_103);
            myMap.events.add('click', window.setClick);
            var city=$(options.city_input).find("option:selected").text();
            if(city=="("+_lang['not_set']+")") city=false;
            var adr=$(this).val();
            if(city) adr+=", "+city;
            if(adr.length<2) return false;

            var search_query = adr;
            var myPointGeoObject = new Array();

            ymaps.geocode(search_query, { results: 1 }).then(function (res) {

                var firstGeoObject = res.geoObjects.get(0);
                if(!firstGeoObject) {alert("no result"); return false;}
                myMap.setCenter(firstGeoObject.geometry.getCoordinates());
                if(that.val().length>3){
                    myMap.setZoom(17);
                }
                else myMap.setZoom(14);

                myMap.options.set({preset:'twirl#redStretchyIcon'});
                myPointGeoObject = new ymaps.GeoObject({
                    geometry: {
                        type: "Point",
                        coordinates: firstGeoObject.geometry.getCoordinates()
                    },
                    properties: {
                        iconContent: adr,
                        balloonContent: adr
                    }
                }, {
                    preset: 'twirl#redStretchyIcon',
                    draggable: false
                });


                if(lastPlaceMark)
                {
                    myMap.geoObjects.remove(lastPlaceMark);

                }else{

                }
                var has=false;
                myMap.geoObjects.each(function (geoObject) {

                    has=true;
                });
                if(has)
                    eval("removePoint_map_yandex_POSITION_"+options.location_id+"__n0_()");
                eval("updatePointPosition_map_yandex_POSITION_"+options.location_id+"__n0_(firstGeoObject)");
                //window.ff(firstGeoObject);
                lastPlaceMark=myPointGeoObject;
                myMap.geoObjects.add(myPointGeoObject);

//по клику открывается балун и перемещается карта, центр координаты метки
                /*          $(document).on('click','.oneLevelSpan',function(){
                 var id = $(this).data("id");
                 var coords = myPointGeoObject[id].geometry.getCoordinates();
                 myPointGeoObject[id].balloon.open();
                 myMap.setZoom(14).panTo(coords,{
                 flying: 1
                 });
                 });*/

            });














            /*  var url="https://geocode-maps.yandex.ru/1.x/?geocode="+encodeURIComponent($(this).val())+"&lang=ru_RU&format=json";
             if(busy) return false;
             busy=true;
             $.get(url, {}, function(data){
             busy=false;
             if(data.response.GeoObjectCollection.featureMember[0].GeoObject.Point.pos)
             {
             if(window.GLOBAL_arMapObjects['map_yandex_LOCATION_103']){
             var pp=data.response.GeoObjectCollection.featureMember[0].GeoObject.Point.pos.split(" ");
             //console.log(pp);
             window.GLOBAL_arMapObjects['map_yandex_LOCATION_103'].setCenter([pp[1],pp[0]], 14);
             }
             }
             });

             console.log($(this).val());
             $("#bx_address_map_yandex_LOCATION_103").val($(this).val()).trigger("focus");
             var select=$(".bx-yandex-address-search-results");
             var pos=$(this).offset();
             select.css({"top":pos.top, left:pos.left});*/
        });

    });


}

function DoAjaxSubmit(f)
{

            var data = new FormData(f);
            var form=$(f);
            var url=form.attr("data-action");
            var urr=(url)?(url):(document.URL);
            form.fadeTo("slow", 0.3);
            $.ajax({
                url: urr,
                data: data,
                cache: false,
                contentType: false,
                processData: false,
                type: 'POST',
                success: function(data){
                    form.fadeTo("slow", 1);
                    form.parent().find(".messages").html(data);
                    $("body").animate({scrollTop:  form.parent().find(".messages").offset().top}, 500);
                    if(data.indexOf("success")>0) form.hide();
                    form.find("[data-n]").each(function(){
                       $(this).attr("name", $(this).attr("data-n"));
                       $(".verbo").remove();
                    });
                    if(form.find(".captcha_form_cont").length)
                    {
                        $.get(urr, {"z-ajax":"Y", "captcha_renew":"Y", "WEB_FORM_ID":form.find("[name='WEB_FORM_ID']").val()}, function (d) {
                            form.find(".captcha_form_cont").html(d)
                        });
                    }
                }
        } );
}
function setCookie(cname, cvalue, exdays) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays*24*60*60*1000));
    var expires = "expires="+ d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}
function getCookie(cname) {
    var name = cname + "=";
    var decodedCookie = decodeURIComponent(document.cookie);
    var ca = decodedCookie.split(';');
    for(var i = 0; i <ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}
$(function() {
    $('.filter-catalog-block a').on('click', function (e) {
        if ($(this).hasClass('gridview')) {
            $(".item_cont").addClass("grid_v").removeClass("list_v");
            $(this).addClass('active');
            $('.listview').removeClass('active');
            setCookie("c_view", "grid", 2);
            return false;

        }
        if ($(this).hasClass('listview')) {
            $(".item_cont").addClass("list_v").removeClass("grid_v");
            $(this).addClass('active');
            $('.gridview').removeClass('active');
            setCookie("c_view", "list", 2);
            return false;

        }
    });

});

$(function () {
    $(document).on("click", "#accordion a", function () {
       if($(this).find("span").hasClass("fa-plus-square-o")){
         $(this).find("span").removeClass("fa-plus-square-o");
         $(this).find("span").addClass("fa-minus-square-o");
       }else{
           $(this).find("span").removeClass("fa-minus-square-o");
           $(this).find("span").addClass("fa-plus-square-o");
       }
    });
});
function showPhone($id){
    $.getJSON(SITE_DIR+"ajax/showphone.php", {"action":"showphone", "id":$id}, function(data){
        $(".organization-btn").html(data.text);
    });
}
function showPhoneVacancy($id, $cid){
    $.getJSON(SITE_DIR+"ajax/showphone.php", {"action":"showphonevacancy", "id":$id, "company_id": $cid}, function(data){
        $(".vacancy-btn").html(data.text);
    });
}
function showPhoneGood($id, $cid){
    $.getJSON(SITE_DIR+"ajax/showphone.php", {"action":"showphonegood", "id":$id, "company_id": $cid}, function(data){
        $(".good-btn").html(data.text);
        if(data.status=='succes'){
            $('#phoneNum').show();
        }else{
            $('#phoneNum').html(_lang['phone_error']);
        }
    });
}
function showPhoneGoodList(_this, $id, $cid){
    $.getJSON(SITE_DIR+"ajax/showphone.php", {"action":"showphonegood", "id":$id, "company_id": $cid}, function(data){
        $(".good-btn").html(data.text);
        if(data.status=='succes'){
            $(_this).html(data.text).attr('href', 'tel:'+data.text);
        }else{
            $(_this).html(_lang['phone_error']);
        }
    });
}

$(function () {
    $(document).on('click', '#tabs>ul a',  function () {
        var _this=$(this);
        setTimeout(function () {
            console.log('here');
            if(_this.hasClass('customize')){
                var top=$(_this.attr('href')).offset().top-100;
                $('html').animate({scrollTop:top}, 700);
            }else{
                $('#tabs ul .active').removeClass('active');
                _this.addClass('active');
                $('.tab-pane').removeClass('in').removeClass('active');
                $(_this.attr('href')).addClass('in').addClass('active');

            }
            //location.hash=  $(this).attr('href');
            if(!CHTB)
                history.pushState(false, false, _this.attr('href'));
        }, 500);

        return false;
    });
    if(location.hash){
        $('#tabs ul a[href="'+location.hash+'"]').trigger('click');
    }
    document.getElementsByTagName("BODY")[0].onhashchange = function() {ChangeTaB()}
    window.onpopstate = function(event) {
        ChangeTaB();
    };

});
var CHTB=false;
function ChangeTaB(){
    CHTB=true;
    if(location.hash){
        $('#tabs ul a[href="'+location.hash+'"]').trigger('click');
    }else{
        $('#tabs ul a:first').trigger('click');
    }
    console.log('brbrbrb');
    CHTB=false;
}
$(document).ready(function(){
    $('#carousel').owlCarousel({
        items:1,
        singleItem:true,
        pagination: false,
        navigation: true,
        navigationText: [
            '<i class="fa fa-angle-left" aria-hidden="true"></i>',
            '<i class="fa fa-angle-right" aria-hidden="true"></i>'
        ],
    });
    $('span.z_link, span.z-link').replaceWith(
        function(){
            var cl=($(this).attr("class"))?($(this).attr("class")):("");
            cl=cl.replace("z_link", "");
            cl+=" z_h_l";

            var target=($(this).attr("target"))?($(this).attr("target")):("");
            var onc=($(this).attr("onclick"))?($(this).attr("onclick")):("");
            var title=$.trim($(this).text());
            var href=$(this).data('link');
            var toggle=$(this).data('toggle')
            var style=$(this).attr('style')
            var id=$(this).attr('id');
            var link='<a rel="nofollow" ';
            if(target){
                link+='target="'+target+'" ';
            }
            if(onc){
                link+='onclick="'+onc.replace(/"/g, "'")+'" ';
            }
            if(title){
                link+='title="'+title+'" ';
            }
            if(href){
                link+='href="'+href+'" ';
            }else{
                cl+=" w_o_h"
            }
            if(style){
                link+='style="'+style+'" ';
            }
            if(id){
                link+='id="'+id+'" ';
            }
            if(toggle){
                link+='data-toggle="'+toggle+'" ';
            }
            if($(this).hasClass("dwn")){
                link+=' download ';
            }
            link+='class="'+cl+'" ' +
                '>'+$(this).html()+'' +
                '</a>'
            return link;
        }
    );

    ///
    var $menu=$("#wrapper_tab");
    if($menu.length){
        var myScroll = new IScroll($(".pr_tablist").wrap("<div>").parent()[0], {
            scrollX: true, scrollY: false, mouseWheel: true, click: true,
            tap: true,
        });
        var onScroll = function () {
            if (myScroll.maxScrollX === myScroll.x)
                $menu.addClass('is-end');
            else
                $menu.removeClass('is-end');
        }
        myScroll.on('scrollStart', onScroll);
        myScroll.on('scrollEnd', onScroll);
    }
    ///
    $(document).on('click', '.f_show_more', function () {
        if($(this).hasClass('opened')){
            $(this).parent().find('.zhidden_p').hide()
            $(this).text($(this).attr('data-default')).removeClass('opened');
        }else{
            $(this).parent().find('.zhidden_p').show()
            $(this).text($(this).attr('data-hide')).addClass('opened');
        }
        return false;
    })

    $(document).on('click', ".filtre-click", function(){
        $(".filtre-btn").toggleClass("current");
        $(".filter").toggleClass("active");
    });
       $(document).on('click', ".category-span", function(){
        $(this).parent().find(".category-span").toggleClass("current");
        $(this).parent().find(".checkbox-check").toggleClass("active");

    });


});
var PromStat={
    setViewCompany:function(id){
        PromStat.send({
            'product':'',
            'user':'',
            'company':id,
            'type':'view',
            'pro':''
        })
    },
    setViewProduct(id){
        PromStat.send({
            'product':id,
            'user':'',
            'company':'',
            'type':'view',
            'pro':''
        })
    },
    setPhoneView(product, company){
        PromStat.send({
            'product':product,
            'user':'',
            'company':company,
            'type':product?'phone':'cphone',
            'pro':''
        })
    },
    setTgClick(product, company){
        PromStat.send({
            'product':product,
            'user':'',
            'company':company,
            'type':'tg_click',
            'pro':''
        })
    },
    send:function (params) {
        return true;
        // params['time']= Date.now();
        // $.get('/ajax/stat.php', params);
    }
}
window.mobileAndTabletCheck = function() {
    let check = false;
    (function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);
    return check;
};
function detectMob() {
    return ( ( window.innerWidth <= 800 ) && ( window.innerHeight <= 600 ) );
}
$(function () {
    $(document).on('click', '.e_link', function () {
            if(!window.mobileAndTabletCheck() && !detectMob()){
                $(this).attr('target', '_blank');
            }
    })
});


$( document ).ready(function(){
    $('.phone-svg').click(function () {
        $(this).parent().find('.phone-popup').addClass('active');
        $('html').addClass('active');
        $('.phone-popup-bg').addClass('active');
        $('header,.container.marginazer,.col-xs-12.col-sm-12.col-md-9.col-lg-9').css({
            'position': 'inherit',

        });
    });
    $('.exit-phone-popup').click(function () {
        $('.phone-popup').removeClass('active');
        $('html').removeClass('active');
        $('.phone-popup-bg').removeClass('active');
        $('header,.container.marginazer,.col-xs-12.col-sm-12.col-md-9.col-lg-9').css({
            'position': 'relative'

        });
    })
})


$( document ).ready(function(){
    $('.phone-svg').click(function () {
        $(this).parent().find('.phone-popup').addClass('active');
        $('html').addClass('active');
        $('.phone-popup-bg').addClass('active');
        $('header,.container.marginazer,.col-xs-12.col-sm-12.col-md-9.col-lg-9').css({
            'position': 'inherit',

        });
    });
    $('.exit-phone-popup').click(function () {
        $('.phone-popup').removeClass('active');
        $('html').removeClass('active');
        $('.phone-popup-bg').removeClass('active');
        $('header,.container.marginazer,.col-xs-12.col-sm-12.col-md-9.col-lg-9').css({
            'position': 'relative'

        });
    })

    /* Callback form popup scripts */

    $('.aptekauz-modal__open').on('click', function (e) {
        e.preventDefault()
        var doc_id = $(this).attr('data-doc_id')
        var clinic_id = $(this).attr('data-clinic_id')
        // var service_id = $(this).attr('data-service_id')
        var clinic_name = $(this).attr('data-clinic_name')
        var clinic_address = $(this).attr('data-clinic_address')
        var clinic_orient = $(this).attr('data-clinic_orient')
        if (doc_id) {
            $('input[name="doctor_id"]').val(doc_id)
        } else {
            $('input[name="doctor_id"]').val('')
        }
        if (clinic_id) {
            $('input[name="organization_id"]').val(clinic_id)
        }
        if (clinic_name) {
            $('.aptekauz-modal__title').html(clinic_name)
        }
        $('.aptekauz-modal__address').html(clinic_address)
        $('.aptekauz-modal__location').html(clinic_orient)
        $('.aptekauz-modal').fadeIn(600);
    })


    $('.aptekauz-modal__done .aptekauz-modal__btn').click(() => {
        $('.aptekauz-modal').fadeOut(600);
        $('.aptekauz-modal-form__input label span').hide();
        $('.aptekauz-modal__wrap').show();
        $('.aptekauz-modal__done').hide();
    })


    $('.aptekauz-modal__close').click(() => {
        $('.aptekauz-modal').fadeOut(600);
        $('.aptekauz-modal-form__input label span').hide();
        $('.aptekauz-modal__wrap').show();
        $('.aptekauz-modal__done').hide();
    })


    $('.aptekauz-modal').click(e => {
        let div = $(".aptekauz-modal__content")
        if (!div.is(e.target)
            && div.has(e.target).length === 0) {
            $('.aptekauz-modal').fadeOut(600)
        }
    })

// ПЕРЕХОД НА ОТПРАВЛЕНО

    $('.aptekauz-modal-form').on('submit', function(e) {
        e.preventDefault()
        form = $(this);
        if ($('.aptekauz-modal-form__input input#first_name').val().length < 1) {
            $('.aptekauz-modal-form__input label span').hide();
            $('.aptekauz-modal-form__input input#first_name').parent().find('span').show();
        } else if ($('.aptekauz-modal-form__input input#last_name').val().length < 1) {
            $('.aptekauz-modal-form__input label span').hide();
            $('.aptekauz-modal-form__input input#last_name').parent().find('span').show();
        } else if ($('.aptekauz-modal-form__input input[name="patient_phone"]').val().length < 1) {
            $('.aptekauz-modal-form__input label span').hide();
            $('.aptekauz-modal-form__input [name="patient_phone"]').parent().find('span').show();
        } else {
            $.ajax({
                url: 'https://main.med24.uz/api/v1/feedbacks',
                type: "POST",
                data: form.serialize() + '&patient_name='+ $('input#first_name').val() + ' '+$('input#last_name').val(),
                success: function (r) {
                    $('.aptekauz-modal-form__input label span').hide();
                    $('.aptekauz-modal__wrap').hide()
                    $('.aptekauz-modal__done').fadeIn(400)
                    form[0].reset();
                },
                error: function (error) {
                    console.log(error);
                }
            });
        }
        return false;
    })
    // $('.aptekauz-modal-form__btn').click(function(e) {
    //     e.preventDefault()
    //     $('.aptekauz-modal__wrap').hide()
    //     $('.aptekauz-modal__done').fadeIn(400)
    // })


    $('.aptekauz-new-price-head__fav').click(function() {
        var favoritesCookie = getCookie('favorites');
        var favoritesIds = [];
        if (favoritesCookie.length > 0) {
            favoritesIds = favoritesCookie.split(',')
        }
        id = $(this).data('id');
        let deleteIndex;
        if (favoritesIds) {
            if (favoritesIds.includes(id.toString())) {
                deleteIndex = favoritesIds.indexOf(id.toString())
                if (deleteIndex !== -1) {
                    favoritesIds.splice(deleteIndex, 1)
                }
            } else {
                favoritesIds.push(id);
            }
            console.log(favoritesIds.toString())
            setCookie('favorites', favoritesIds.toString(), 30);
        } else {
            setCookie('favorites', favoritesIds.toString(), 30);
        }
        console.log(favoritesIds, id)
        if (!$(this).hasClass('active')) {
            $('.aptekauz-fav-popup').addClass('show')
        }
        $(this).toggleClass('active')
    })

    $('.newap-price-item__fav').click(function () {
        var favoritesCookie = getCookie('favorite_orgs');
        var favoritesIds = [];
        if (favoritesCookie.length > 0) {
            favoritesIds = favoritesCookie.split(',')
        }
        id = $(this).data('id');
        let deleteIndex;
        if (favoritesIds) {
            if (favoritesIds.includes(id.toString())) {
                deleteIndex = favoritesIds.indexOf(id.toString())
                if (deleteIndex !== -1) {
                    favoritesIds.splice(deleteIndex, 1)
                }
            } else {
                favoritesIds.push(id);
            }
            console.log(favoritesIds.toString())
            setCookie('favorite_orgs', favoritesIds.toString(), 30);
        } else {
            setCookie('favorite_orgs', favoritesIds.toString(), 30);
        }
        // console.log(favoritesIds, id)
        // if (!$(this).hasClass('active')) {
        //     $('.aptekauz-fav-popup').addClass('show')
        // }
        $(this).toggleClass('active')
    });
    var favoriteOrgs = getCookie('favorite_orgs');

    if (favoriteOrgs) {
        var favoritesIds = favoriteOrgs.split(',')
        $('.newap-price-item__fav').each(function () {
            var orgId = $(this).data('id');
            console.log(orgId)
            console.log(favoritesIds)
            if(jQuery.inArray(orgId.toString(), favoritesIds) !== -1) {
                $(this).addClass('active');
            }
            // if (favoritesIds.includes(orgId)) {
            //     $(this).addClass('active');
            // }
        });
    }

    $('.aptekauz-fav-popup__close').click(function() {
        $('.aptekauz-fav-popup').removeClass('show')
    })
})