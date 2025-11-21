 //getting element by ID
        const element = document.getElementById('one');
        element.style.backgroundColor = "yellow";
        element.style.padding = "20px";
        element.style.border = "2px solid red";
        //animation
        element.animate([
            { transform: 'translateY(0px)' },
            { transform: 'translateY(100px)' },
            { transform: 'translateY(0px)' }
        ], {
            duration: 2000,
            iterations: Infinity
        });
        //animate type 2
        element.animate([
            { opacity: 1 },
            { opacity: 0.5 },
            { opacity: 1 }
        ], {
            duration: 3000,
            iterations: Infinity
        });
        //animate type 3
        element.animate([
            { backgroundColor: 'yellow' },
            { backgroundColor: 'red' },
            { backgroundColor: 'yellow' }
        ], {
            duration: 4000,
            iterations: Infinity
        });
        //animate type 4
        element.animate([
            { borderRadius: '0px' },
            { borderRadius: '50px' },
            { borderRadius: '0px' }
        ], {
            duration: 5000,
            iterations: Infinity
        });
        //animate type 5
        element.animate([
            { boxShadow: '0px 0px 5px black' },
            { boxShadow: '0px 0px 20px black' },
            { boxShadow: '0px 0px 5px black' }
        ], {
            duration: 6000,
            iterations: Infinity
        });
        //animate type 6
        element.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(1.5)' },
            { transform: 'scale(1)' }
        ], {
            duration: 7000,
            iterations: Infinity
        });
        //animate type 7
        element.animate([
            { transform: 'rotate(0deg)' },
            { transform: 'rotate(360deg)' },
            { transform: 'rotate(0deg)' }
        ], {
            duration: 8000,
            iterations: Infinity
        });
        //get element by class name
        const elements = document.getElementsByClassName('two');
        for (let i = 0; i < elements.length; i++) {
            elements[i].style.backgroundColor = "lightblue";}
        //get element by tag name
        const tagElements = document.getElementsByTagName('p');
        for (let i = 0; i < tagElements.length; i++) {
            tagElements[i].style.fontSize = "18px";}