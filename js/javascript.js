//  ###################################################################
//	Powered by A&A Digital Agency (From Almir Internet Solutions GROUP)
//	www.almir.co.il || info@almir.co.il
//	Developer : Albert Amir
//	Phone/Fax: +972 04-63-63-281
//	Mobile: +972 0523731057
//  ###################################################################

function Asm_ShowError(text, containerId, fieldName) {
    Swal.fire({
        icon: 'error',
        title: 'שגיאה',
        text: text,
        confirmButtonText: 'סגור',
        didClose: () => {
            const el = $("#" + containerId + " [name='" + fieldName + "']")[0];
            if (el) {
                //el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                //el.focus();
            }
        }
    });
}

        
function strpos (haystack, needle, offset) {
	//  discuss at: http://locutus.io/php/strpos/
	//	original by: Kevin van Zonneveld (http://kvz.io)
	//	improved by: Onno Marsman (https://twitter.com/onnomarsman)
	//	improved by: Brett Zamir (http://brett-zamir.me)
	//	bugfixed by: Daniel Esteban
	//  example 1: strpos('Kevin van Zonneveld', 'e', 5)
	//  returns 1: 14
	var i = (haystack + '')
	.indexOf(needle, (offset || 0))
	return i === -1 ? false : i
}

function trim(str, chr) {
	var rgxtrim = (!chr) ? new RegExp('^\\s+|\\s+$', 'g') : new RegExp('^'+chr+'+|'+chr+'+$', 'g');
	return str.replace(rgxtrim, '');
}


function rtrim(str, chr) {
	var rgxtrim = (!chr) ? new RegExp('\\s+$') : new RegExp(chr+'+$');
	return str.replace(rgxtrim, '');
}


function ltrim(str, chr) {
	var rgxtrim = (!chr) ? new RegExp('^\\s+') : new RegExp('^'+chr+'+');
	return str.replace(rgxtrim, '');
}

function toggler(divId) {
    $("#"+divId).toggle();
	/*
	var obj = document.getElementById(divId);

	if(obj.style.display=='none'){
		obj.style.display = 'block';
	} else {
		obj.style.display = 'none';
	}
	*/
}




function copyToClipboard(text) {
    if (window.clipboardData && window.clipboardData.setData) {
        // IE specific code path to prevent textarea being shown while dialog is visible.
        return clipboardData.setData("Text", text); 

    } else if (document.queryCommandSupported && document.queryCommandSupported("copy")) {
        var textarea = document.createElement("textarea");
        textarea.textContent = text;
        textarea.style.position = "fixed";  // Prevent scrolling to bottom of page in MS Edge.
        document.body.appendChild(textarea);
        textarea.select();
        try {
            return document.execCommand("copy");  // Security exception may be thrown by some browsers.
        } catch (ex) {
            console.warn("העתקה נכשלה", ex);
            return false;
        } finally {
            document.body.removeChild(textarea);
			alert("העתקה עברה בהצלחה, עכשיו הדביקו את הקישור במיקום הרצוי");
        }
    }
}  


function copyToClipboardSecond(myInput) {
  /* Get the text field */
  var copyText = document.getElementById(myInput);

  /* Select the text field */
  copyText.select();
  copyText.setSelectionRange(0, 99999); /* For mobile devices */

  /* Copy the text inside the text field */
  document.execCommand("copy");

  /* Alert the copied text */
  //alert("העתקת קישור לזכרון עברה בהצלחה, עכשיו הדביקו את הקישור במיקום הרצוי."+"\n\n"+copyText.value);
  alert("התוכן הועתק ונשמר בזכרון, עכשיו הדביקו את התוכן במיקום הרצוי.");
}



function ValidateEmail(input) {

    var validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

    if (input.value.match(validRegex))
    {
        //alert("Valid email address!");
        //document.form1.text1.focus();
        return true;

    } else {

        //alert("Invalid email address!");
        //document.form1.text1.focus();
        return false;

    }
}


function isValidEmailAddress(emailAddress)
{
    var pattern = /^([a-z\d!#$%&'*+\-\/=?^_`{|}~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+(\.[a-z\d!#$%&'*+\-\/=?^_`{|}~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+)*|"((([ \t]*\r\n)?[ \t]+)?([\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|\\[\x01-\x09\x0b\x0c\x0d-\x7f\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))*(([ \t]*\r\n)?[ \t]+)?")@(([a-z\d\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|[a-z\d\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF][a-z\d\-._~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]*[a-z\d\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])\.)+([a-z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|[a-z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF][a-z\d\-._~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]*[a-z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])\.?$/i;
    return pattern.test(emailAddress);
}


function checkPhoneNumber(CHKNumber)
{
	TempLength = document.getElementById(CHKNumber.id).value.length;
	TempValue = document.getElementById(CHKNumber.id).value;
	FixValue="";
	for(count = 0; count < TempLength; count++){
		if (TempValue.substring(count,count+1)=="*"){
		 FixValue=FixValue+TempValue.substring(count,count+1);
		}
		else{
		   if (!isNaN(TempValue.substring(count,count+1)) && TempValue.substring(count,count+1)!=" ") {
				FixValue=FixValue+TempValue.substring(count,count+1);
		   }
		}
	}
	var index888 = FixValue.indexOf( "*" );
	
	if (index888 != 0 && (FixValue.length < 9 || FixValue.length > 10))
	{
		if (index888 != 0 && (FixValue.length < 9 || FixValue.length > 10))
		{
			if (FixValue.length < 9 && document.getElementById(CHKNumber.id).value!=""){
				/* חסרות ספרות */
				document.getElementById(CHKNumber.id).value = "";
				document.getElementById(CHKNumber.id).select();
				return false;
			}
			if (FixValue.length > 15 && document.getElementById(CHKNumber.id).value!=""){
				/* יותר מידי ספרות */
				document.getElementById(CHKNumber.id).value = "";
				document.getElementById(CHKNumber.id).select();
				return false;
			}
		}
	}
	//=============================================
	if (FixValue.length == 9)
	{
	   ValueTemp=TempValue.substring(0,2);
		var reg9 = /^\(?([0-9]{2})\)?[-.]?([0-9]{3})[-.]?([0-9]{4})$/;  
			var OK = reg9.exec(FixValue);  
			if (!OK || ValueTemp=="05" || ValueTemp=="01" || ValueTemp=="06" || ValueTemp=="07")  {
			   document.getElementById(CHKNumber.id).value = "";
			   document.getElementById(CHKNumber.id).select();
			   return false;
			}
			else  {
				var formattedPhoneNumber = FixValue.replace(reg9, "$1-$2-$3");
				 //document.getElementById(CHKNumber.id).value = formattedPhoneNumber;
			}
	}
	
	if (FixValue.length == 10){
		var tv = TempValue.substring(0,2)
		if (tv == "19" || tv == "18" || tv == "17" || tv == "15"){
		  var reg1800 = /^\(?([0-9]{1})\)?[-.]?([0-9]{3})[-.]?([0-9]{3})[-.]?([0-9]{3})$/;
		  var formattedPhoneNumber = FixValue.replace(reg1800, "$1-$2-$3-$4");
		  //document.getElementById(CHKNumber.id).value = formattedPhoneNumber;
		}
		else {
		  ValueTemp10=TempValue.substring(0,2);
			if (ValueTemp10=="01" || ValueTemp10=="02" || ValueTemp10=="03" || ValueTemp10=="04" || ValueTemp10=="06" || ValueTemp10=="08" || ValueTemp10=="09")  {
				document.getElementById(CHKNumber.id).value = "";
				document.getElementById(CHKNumber.id).select();
				return false;
			}
			else{
				var reg10 = /^\(?([0-9]{3})\)?[-.]?([0-9]{3})[-.]?([0-9]{4})$/;
				var formattedPhoneNumber =FixValue.replace(reg10, "$1-$2-$3");
				//document.getElementById(CHKNumber.id).value = formattedPhoneNumber;
			}
		}
	}
	
	var index =FixValue.indexOf( "*" );
	if (index == 0){
		 document.getElementById(CHKNumber.id).value = FixValue;
	}
	//=============================================
	return true;
} 

function checkPhoneNumber2024(CHKNumber)
{
    if(CHKNumber==null || CHKNumber=="")
    {
        return false;
    }
    else
    {
        var phoneNumberPattern = /^([0]\d{1,3}[-])?\d{7,10}$/;
        var TestResult = phoneNumberPattern.test(CHKNumber);

        if(TestResult===false){
            return false;
        }else{
            return true;
        }
        
    }
    
}



/*
How to use: onkeypress="return isNumberKey(event)"
*/
function isNumberKey(evt)
{
	var charCode = (evt.which) ? evt.which : evt.keyCode;
	
	if (charCode != 46 && charCode > 31 && (charCode < 48 || charCode > 57))
 	return false;
	
	return true;
}


/*
How to use: onkeypress="return fun_AllowOnlyAmountAndDot(this.id);"
*/

function fun_AllowOnlyAmountAndDot(txt)
{
	if(event.keyCode > 47 && event.keyCode < 58 || event.keyCode == 46)
	{
	   var txtbx=document.getElementById(txt);
	   var amount = document.getElementById(txt).value;
	   var present=0;
	   var count=0;

	   if(amount.indexOf(".",present)||amount.indexOf(".",present+1));
	   {
	  // alert('0');
	   }

	  /*if(amount.length==2)
	  {
		if(event.keyCode != 46)
		return false;
	  }*/
	   do
	   {
	   present=amount.indexOf(".",present);
	   if(present!=-1)
		{
		 count++;
		 present++;
		 }
	   }
	   while(present!=-1);
	   if(present==-1 && amount.length==0 && event.keyCode == 46)
	   {
			event.keyCode=0;
			//alert("Wrong position of decimal point not  allowed !!");
			return false;
	   }

	   if(count>=1 && event.keyCode == 46)
	   {

			event.keyCode=0;
			//alert("Only one decimal point is allowed !!");
			return false;
	   }
	   if(count==1)
	   {
		var lastdigits=amount.substring(amount.indexOf(".")+1,amount.length);
		if(lastdigits.length>=2)
					{
					  //alert("Two decimal places only allowed");
					  event.keyCode=0;
					  return false;
					  }
	   }
			return true;
	}
	else
	{
			event.keyCode=0;
			//alert("Only Numbers with dot allowed !!");
			return false;
	}

}






function number_format (number, decimals, decPoint, thousandsSep) 
{
  number = (number + '').replace(/[^0-9+\-Ee.]/g, '')
  var n = !isFinite(+number) ? 0 : +number
  var prec = !isFinite(+decimals) ? 0 : Math.abs(decimals)
  var sep = (typeof thousandsSep === 'undefined') ? ',' : thousandsSep
  var dec = (typeof decPoint === 'undefined') ? '.' : decPoint
  var s = ''

  var toFixedFix = function (n, prec) {
    if (('' + n).indexOf('e') === -1) {
      return +(Math.round(n + 'e+' + prec) + 'e-' + prec)
    } else {
      var arr = ('' + n).split('e')
      var sig = ''
      if (+arr[1] + prec > 0) {
        sig = '+'
      }
      return (+(Math.round(+arr[0] + 'e' + sig + (+arr[1] + prec)) + 'e-' + prec)).toFixed(prec)
    }
  }

  // @todo: for IE parseFloat(0.55).toFixed(0) = 0;
  s = (prec ? toFixedFix(n, prec).toString() : '' + Math.round(n)).split('.')
  if (s[0].length > 3) {
    s[0] = s[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, sep)
  }
  if ((s[1] || '').length < prec) {
    s[1] = s[1] || ''
    s[1] += new Array(prec - s[1].length + 1).join('0')
  }

  return s.join(dec)
  /*
	1	number_format(1234.56)	'1,235'
	2	number_format(1234.56, 2, ',', ' ')	'1 234,56'
	3	number_format(1234.5678, 2, '.', '')	'1234.57'
	4	number_format(67, 2, ',', '.')	'67,00'
	5	number_format(1000)	'1,000'
	6	number_format(67.311, 2)	'67.31'
	7	number_format(1000.55, 1)	'1,000.6'
	8	number_format(67000, 5, ',', '.')	'67.000,00000'
	9	number_format(0.9, 0)	'1'
	10	number_format('1.20', 2)	'1.20'
	11	number_format('1.20', 4)	'1.2000'
	12	number_format('1.2000', 3)	'1.200'
	13	number_format('1 000,50', 2, '.', ' ')	'100 050.00'
	14	number_format(1e-8, 8, '.', '')	'0.00000001'
  */
}




var setCalsClearButton = function(year,month,elem){
    var afterShow = function(){
        var d = new $.Deferred();
        var cnt = 0;
        setTimeout(function(){
            if(elem.dpDiv[0].style.display === "block"){
                d.resolve();
            }
            if(cnt >= 500){
                d.reject("datepicker show timeout");
            }
            cnt++;
        },10);
        return d.promise();
    }();

    afterShow.done(function(){

        
        $('.ui-datepicker').css('z-index', 2000);

        var buttonPane = $( elem ).datepicker( "widget" ).find( ".ui-datepicker-buttonpane" );

        var btn = $('<button class="ui-datepicker-current ui-state-default ui-priority-primary ui-corner-all" type="button">נקה</button>');
        btn.off("click").on("click", function () {
                $.datepicker._clearDate( elem.input[0] );
            });
        btn.appendTo( buttonPane );
    });
}