//  ###################################################################
//	Powered by A&A Digital Agency (From Almir Internet Solutions GROUP)
//	www.almir.co.il || info@almir.co.il
//	Developer : Albert Amir
//	Phone/Fax: +972 04-63-63-281
//	Mobile: +972 0523731057
//  ###################################################################


function CallShop_CopyPart2To3(GetFrm)
{
    var Frm = document.getElementById(GetFrm);	
        Frm.Shipping_FullName.value = Frm.FullName.value;
        Frm.Shipping_Phone.value = Frm.Phone.value;
        Frm.Shipping_Email.value = Frm.Email.value;
}


function CallShop_CreateOrder(GetFrm,PaymentType,id_landing_page,whatsapp_phone)
{
    var Frm = document.getElementById(GetFrm);	
    
		if($("#"+GetFrm+" #FullName").val()=="") {
            $("#BuyerDetails-tab").tab("show"); 
            alert("נא לרשום שם הקונה");  Frm.FullName.focus(); return false; 
        }
        if($("#"+GetFrm+" #Phone").val()=="") {
            $("#BuyerDetails-tab").tab("show"); 
            alert("נא לרשום טלפון הקונה"); Frm.Phone.focus(); return false; 
        }
        
        if($("#"+GetFrm+" #Phone").val()!="" && checkPhoneNumber2024($("#"+GetFrm+" #Phone").val())==false) {
            $("#BuyerDetails-tab").tab("show"); 
            alert("נא לרשום טלפון תקין של הקונה"); Frm.Phone.focus(); return false; 
        }
    
        
        if($("#"+GetFrm+" #Shipping_FullName").val()=="") {
            $("#ShippingDetails-tab").tab("show"); 
            alert("נא לרשום שם המקבל"); Frm.Shipping_FullName.focus(); return false; 
        }
        if($("#"+GetFrm+" #Shipping_Phone").val()=="") {
            $("#ShippingDetails-tab").tab("show"); 
            alert("נא לרשום טלפון המקבל"); Frm.Shipping_Phone.focus(); return false; 
        }
        if($("#"+GetFrm+" #Shipping_Phone").val()!="" && checkPhoneNumber2024($("#"+GetFrm+" #Shipping_Phone").val())==false) {
            $("#ShippingDetails-tab").tab("show"); 
            alert("נא לרשום טלפון תקין של המקבל"); Frm.Shipping_Phone.focus(); return false; 
        }
        if($("#"+GetFrm+" #Shipping_City").val()=="") {
            $("#ShippingDetails-tab").tab("show"); 
            alert("נא לרשום עיר למשלוח"); Frm.Shipping_City.focus(); return false; 
        }
        if($("#"+GetFrm+" #Shipping_Address").val()=="") {
            $("#ShippingDetails-tab").tab("show"); 
            alert("נא לרשום כתובת המשלוח"); Frm.Shipping_Address.focus(); return false; 
        }
        if($("#"+GetFrm+" #Shipping_House").val()=="") {
            $("#ShippingDetails-tab").tab("show"); 
            alert("נא לרשום מספר הבית"); Frm.Shipping_House.focus(); return false; 
        }
        /*
        if($("#"+GetFrm+" #Shipping_Room").val()=="") {
            $("#ShippingDetails-tab").tab("show"); 
            alert("נא לרשום מספר דירה"); Frm.Shipping_Room.focus(); return false; 
        }
        */
        
        if(PaymentType=='CreditCard' || PaymentType=='PayPal') {
            if( $("#"+GetFrm+" #terms").is(':checked') ) {
            
            } else {
                alert("נא לאשר תקנון האתר על מנת להמשיך"); return false; 
            }
        }

        $.LoadingOverlay("show", {
            image       : "",
            text        : "מייצר הזמנה..."
        });
    
        var data = "";
            data+= "task=CreateOrder";
            data+= "&id_landing_page="+$("#"+GetFrm+" #id_landing_page").val();
            data+= "&id_affiliate="+$("#"+GetFrm+" #id_affiliate").val();
            data+= "&PaymentType="+PaymentType;
            data+= "&Fields[FullName]="+$("#"+GetFrm+" #FullName").val();
            data+= "&Fields[Phone]="+$("#"+GetFrm+" #Phone").val();
            data+= "&Fields[Email]="+$("#"+GetFrm+" #Email").val();
            data+= "&Fields[Shipping_FullName]="+$("#"+GetFrm+" #Shipping_FullName").val();
            data+= "&Fields[Shipping_Phone]="+$("#"+GetFrm+" #Shipping_Phone").val();
            data+= "&Fields[Shipping_Email]="+$("#"+GetFrm+" #Shipping_Email").val();
            data+= "&Fields[Shipping_City]="+$("#"+GetFrm+" #Shipping_City").val();
            data+= "&Fields[Shipping_Address]="+$("#"+GetFrm+" #Shipping_Address").val();
            data+= "&Fields[Shipping_House]="+$("#"+GetFrm+" #Shipping_House").val();
            data+= "&Fields[Shipping_Room]="+$("#"+GetFrm+" #Shipping_Room").val();
            data+= "&Fields[Remark]="+$("#"+GetFrm+" #Remark").val();
            data+= "&Fields[Terms]="+$("#"+GetFrm+" #Terms").val();

            $.ajax({
                type: "POST" ,
                url: 'GlobalIncludes/_CLASS/class.shop.php' ,
                data: data ,
                async: false ,
                cache: false ,
                timeout: 5000 ,
                dataType: 'text' ,
                error: function() {
                    return 'error';
                },
                success: function(Result) {
                    Result = trim(Result," ");

                    setTimeout(function(){
                        switch(PaymentType)
                        {
                            case "WhatsApp":    $.LoadingOverlay("text", "הזמנה נוצרה, מכין את ההזמנה לוואטסאפ");               break;
                            case "PayPal":      $.LoadingOverlay("text", "הזמנה נוצרה, אתם מועברים לעמוד תשלום ב PayPal...");   break;
                            case "CreditCard":  $.LoadingOverlay("text", "הזמנה נוצרה, אתם מועברים לעמוד תשלום באשראי...");     break;
                        }
                        
                        setTimeout(function(){
                            $.LoadingOverlay("hide"); 
                            
                            Result = trim(Result," ");
                            //alert(Result);
                            if (Result.search("{success}")>0) {
                                const myArray = Result.split("_____");
                                
                                switch(PaymentType)
                                {
                                    case "WhatsApp":
                                        var location_href 	= "https://api.whatsapp.com/send?phone="+whatsapp_phone+"&text="+myArray[1]+"&source=&data=";
                                            window.location.href = location_href;
                                        break;
                                        
                                    case "PayPal":
                                        window.location.href = myArray[1];
                                        break;

                                    case "CreditCard":
                                        var location_href 	= "payfororder.php?scode="+myArray[1];
                                            window.top.location.href = location_href;
                                        
                                        /*
                                        $("#SelectPaymentStyle").hide(); 
                                        var $iframe = $('#PayPlusFormSrc');
                                        if ($iframe.length) {
                                            $iframe.attr('src',myArray[1]);
                                        }
                                        $("#PayPlusForm").show(); 
                                        */
                                        break;
                                }
                            }
                            
                            
                            if (Result.search("{bad}")>0) {
                                const myArray = Result.split("_____");
                                alert(myArray[1]);
                                false;
                            }
                            
                            
                            
                        }, 1500);
                    }, 1000);
                    
                }
            });
    
}


function CallShop_DeleteProductFromBasket(GetProduct,id_landing_page)
{
    var mess = confirm("להסיר את המוצר מהעגלת הקניות?");
    if(mess)
    {
        $.LoadingOverlay("show", {
            image       : "",
            text        : "מסיר מוצר מהעגלת הקניות..."
        });

       var data = "";
            data+= "task=DeleteProductFromBasket";
            data+= "&id_product="+GetProduct;
            data+= "&id_landing_page="+id_landing_page;

            $.ajax({
                type: "POST" ,
                url: 'GlobalIncludes/_CLASS/class.shop.php' ,
                data: data ,
                async: false ,
                cache: false ,
                timeout: 5000 ,
                dataType: 'text' ,
                error: function() {
                    return 'error';
                },
                success: function(Result) {

                    setTimeout(function(){
                        $.LoadingOverlay("text", "פריט הוסר בהצלחה");
                        
                        CallShop_ModalContentBasket('ModalBasketContent',id_landing_page);
                        CallShop_CreateBasketCounter(id_landing_page);
                        
                        setTimeout(function(){
                            $.LoadingOverlay("hide"); 
                        }, 500);
                    }, 500);
                    
                }
            });
        
    }
}


function CallShop_ModalContentBasket(GetFillContent,id_landing_page)
{
    var data = "";
        data+= "task=ModalContentBasket";
        data+= "&id_landing_page="+id_landing_page;
    
        $.ajax({
            type: "POST" ,
            url: 'GlobalIncludes/_CLASS/class.shop.php' ,
            data: data ,
            async: false ,
            cache: false ,
            timeout: 5000 ,
            dataType: 'text' ,
            error: function() {
                return 'error';
            },
            success: function(Result) {

                Result = trim(Result," ");
                $("#"+GetFillContent).html(Result);
                
            }
        });
}


function CallShop_SelectFoodAddons(id_product,GetThis)
{
    var CurrentAddons = $("#FoodAddons_"+id_product).val();
    if($(GetThis).is(":checked"))
    {
        if(CurrentAddons==''){
            $("#FoodAddons_"+id_product).val(GetThis.value);
        } else {
            $("#FoodAddons_"+id_product).val(CurrentAddons+","+GetThis.value);
        }
    }
    else
    {
        var Result = CurrentAddons.replace(GetThis.value, "");
        
        $("#FoodAddons_"+id_product).val(Result);
    }
    
    var NewCurrentAddons = $("#FoodAddons_"+id_product).val();
    
    var Fix = NewCurrentAddons.replace(",," , ",");
        Fix = rtrim(Fix,",");
    $("#FoodAddons_"+id_product).val(Fix);
}


function CallShop_AddToBasket(GetData)
{
    /*
        "css"         : {
            "border"        : "4px dashed gold",
            "padding"       : "10px",
            "class"         : "asm-your-custom-class"
        },
    */
	$.LoadingOverlay("show", {
        "image"       : "",
        "css"         : {
            "font-size"     : "16px",
            "text-align"    : "center"
        },
        "text"        : "מוסיף/ מעדכן מוצר בעגלת הקניות..."
    });

	if(GetData.quantity<=0){ 
        GetData.quantity = 1; 
    }
       
    var data = "";
        data+= "task=AddToBasket";
        data+= "&id_landing_page="+encodeURIComponent(GetData.id_landing_page);
        data+= "&id_product="+encodeURIComponent(GetData.id_product);
        data+= "&id_section="+encodeURIComponent(GetData.id_section);
        data+= "&JsonPosition="+encodeURIComponent(GetData.JsonPosition);
        data+= "&quantity="+encodeURIComponent(GetData.quantity);

        /* if ('FoodAddons' in GetData) { */
        //if (GetData.hasOwnProperty("FoodAddons")) {
        if($("#FoodAddons_"+GetData.id_product).length)
        {
            data+= "&FoodAddons="+encodeURIComponent( $("#FoodAddons_"+GetData.id_product).val() );
        }
        //alert(GetData.quantity);
    

        $.ajax({
            type: "POST" ,
            url: 'GlobalIncludes/_CLASS/class.shop.php' ,
            data: data ,
            async: false ,
            cache: false ,
            timeout: 5000 ,
            dataType: 'text' ,
            error: function() {
                return 'error';
            },
            success: function(Result) {

                Result = trim(Result," ");
                
                if(Result.search("{lp_not_exist}")>0) {
                    setTimeout(function(){
                        $.LoadingOverlay("text", "האתר לא פעיל");
                            setTimeout(function(){
                                $.LoadingOverlay("hide"); 
                            }, 1500);
                    }, 1000);

                    return true;
                } else if (Result.search("{success}")>0) {
                    setTimeout(function(){
                        $.LoadingOverlay("text", "המוצר נוסף/ עודכן בהצלחה");

                            setTimeout(function(){
                                $.LoadingOverlay("hide"); 

                                //location.reload();
                                CallShop_CreateBasketCounter(GetData.id_landing_page);

                                
                                //$(".SelectAddons"+GetData.id_product+"_"+GetData.JsonPosition).modal('hide'); 
                                for(cnt=0;  cnt<=10;    cnt++)
                                {
                                    $(".SelectAddons"+GetData.id_product+"_"+cnt).modal('hide');   
                                }
                                $(".MultiPrice"+GetData.id_product).modal('hide'); 
                                
                                /*
                                // זה כאשר יש תוספות ורתבים למנה
                                if (GetData.hasOwnProperty("FoodAddons")) {
                                    //$("."+GetData.ModalName).modal('hide');
                                    $(".SelectAddons"+GetData.id_product).modal('hide'); 
                                }
                                
                                // זה כשיש חלון עם מולטי מחירים, אחרי הוספה לסל שיסגור את זה
                                if(GetData.JsonPosition!=''){ 
                                    //$("."+GetData.ModalName).modal('hide'); 
                                    $(".MultiPrice"+GetData.id_product).modal('hide'); 
                                }
                                */
                                
                            }, 1500);

                    }, 1000);
                }
                
                
            }
        });
}



function CallShop_BasketDoPlusMinus(GetType,GetIdProduct)
{
    switch(GetType)
    {
        case "plus":
            var my_plus = parseInt($('#BPQ_A_'+GetIdProduct).text())+1;
                if(my_plus<=0){ my_plus = 1; }
            $('#BPQ_C_'+GetIdProduct).html(my_plus);
            $('#BPQ_B_'+GetIdProduct).html(my_plus); 
            $('#BPQ_A_'+GetIdProduct).html(my_plus); 
            break;
        
        case "minus":
            var my_minus = parseInt($('#BPQ_A_'+GetIdProduct).text())-1;
                if(my_minus<=0){ my_minus = 1; }
            $('#BPQ_C_'+GetIdProduct).html(my_minus);
            $('#BPQ_B_'+GetIdProduct).html(my_minus);
            $('#BPQ_A_'+GetIdProduct).html(my_minus);
            break;
    }
    
    var TotalSum = parseInt($('#BPQ_A_'+GetIdProduct).text())*parseInt($('#BPQ_PRICE_'+GetIdProduct).text());    
        TotalSum = number_format(TotalSum,2);
    $('#BPQ_T_'+GetIdProduct).html(TotalSum);
}



function CallShop_CreateBasketCounter(id_landing_page)
{
    var data = "";
        data+= "task=CreateBasketCounter";
        data+= "&id_landing_page="+id_landing_page;

        $.ajax({
            type: "POST" ,
            url: 'GlobalIncludes/_CLASS/class.shop.php' ,
            data: data ,
            async: false ,
            cache: false ,
            timeout: 5000 ,
            dataType: 'text' ,
            error: function() {
                return 'error';
            },
            success: function(Result) {

                Result = trim(Result," ");
                const myArray = Result.split("_____");
                let CountProducts = myArray[1];
                $("#CounterProducts").html(CountProducts+"");
            }
        });
}




$(document).ready(function() {
    var index = 0;
    var slides = $('.text-slide');
    var totalSlides = slides.length;
    var dots = $('.pagination-dot');
    
    // הצגת הטקסט הראשון
    $(slides[index]).addClass('active');
    $(dots[index]).addClass('active');
    
    // פונקציה להחלפת טקסטים
    function changeSlide() {
        $(slides[index]).removeClass('active');
        $(dots[index]).removeClass('active');
        index = (index + 1) % totalSlides;
        $(slides[index]).addClass('active');
        $(dots[index]).addClass('active');
    }

    // החלפת טקסט כל 4 שניות
    setInterval(changeSlide, 4000);

    // חץ שמאלה
    $('.left-arrow').click(function() {
        $(slides[index]).removeClass('active');
        $(dots[index]).removeClass('active');
        index = (index - 1 + totalSlides) % totalSlides;
        $(slides[index]).addClass('active');
        $(dots[index]).addClass('active');
    });

    // חץ ימינה
    $('.right-arrow').click(function() {
        $(slides[index]).removeClass('active');
        $(dots[index]).removeClass('active');
        index = (index + 1) % totalSlides;
        $(slides[index]).addClass('active');
        $(dots[index]).addClass('active');
    });
    
    // שינוי של הטקסט כשיש שינוי ב-Dot
    $('.pagination-dot').click(function() {
        index = $(this).index();  // מקבל את האינדקס של ה-dot שנלחץ
        changeText(index);         // מעדכן את הטקסט על פי האינדקס
    });
    
    // פונקציה שמבצע שינוי של הטקסטים המתאימים
    function changeText(index) {
        // הסתר את כל האזורים
        $('.text-slide').fadeOut();
        
        // הצג את האזור המתאים לפי האינדקס
        $('.text-slide').eq(index).fadeIn();
        
        // עדכון של ה-pagination דots - לסמן את ה-dot הנבחר
        $('.pagination-dot').removeClass('active');
        $('.pagination-dot').eq(index).addClass('active');
    }

    // הפעלת שינוי של הטקסט הראשון בהתחלה
    changeText(index);
    
    
});









