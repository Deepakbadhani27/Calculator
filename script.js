var a,b,c,o;
function setData(v)
		{
			var j = document.getElementById('inputbox').value;
			document.getElementById('inputbox').value=j+v;	
		}
			
	function setOper(op)
		{
		   a = document.getElementById('inputbox').value;		
		   document.getElementById('inputbox').value=' ';
		   o=op;		
		}
	function calculation()
		{
		  b = document.getElementById('inputbox').value;		
		  
 		  if(o=='p')
		  {
			c = parseInt(a) + parseInt(b);
		  }		   		  	
		  else if(o=='s')
		  {
			c = parseInt(a) - parseInt(b);
		  }		   		  	
 		  else if(o=='m')
		  {
			c = parseInt(a) * parseInt(b);
		  }		   		  	
 		  else if(o=='d')
		  {
			c = parseInt(a) / parseInt(b);
		  }		   		  	
		  else
		  {
			c='NAN';
		  } 
		document.getElementById('inputbox').value = c;	
					
		}
	function ct()
		{
			
			a=0;
			b=0;
			o='';
			
		  document.getElementById('inputbox').value =' ';
		}	


		  	
			


