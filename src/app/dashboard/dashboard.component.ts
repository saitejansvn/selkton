import {Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables)
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit  {
  public config:any={

    type: 'pie',
data:{
   labels:['JAN','FEB','MAR'],
   datasets:[
    {
      label:'Sales',
      data:['123','333','555'],
      backgroundColor:'skyblue'
    },
    {
      label:'Customers',
      data:['332','323','898'],
      backgroundColor:'brown'
    }
   ]
},
options: {
  responsive: true,
  maintainAspectRatio: false, // Allows height adjustment
}
};

public config1:any={

  type: 'bar',
data:{
 labels:['JAN','FEB','MAR'],
 datasets:[
  {
    label:'Sales',
    data:['123','333','555'],
    backgroundColor:'blue'
  },
  {
    label:'Customers',
    data:['332','323','898'],
    backgroundColor:'red'
  }
 ]
},
options: {
  responsive: true,
  maintainAspectRatio: true, // Allows height adjustment
}
};

public config2:any={
  type: 'doughnut',
data:{
  labels: [
    'Red',
    'Blue',
    'Yellow'
  ],
  datasets: [{
    label: 'My First Dataset',
    data: [300, 50, 100],
    backgroundColor: [
      'rgb(255, 99, 132)',
      'rgb(54, 162, 235)',
      'rgb(255, 205, 86)'
    ],
    hoverOffset: 4
  }]
},
options: {
  responsive: true,
  maintainAspectRatio: false, // Allows height adjustment
}
};
public config3:any={
  type: 'line',
data: {
  labels: ['jan','feb','mar'],
  datasets: [{
    label: 'My First Dataset',
    data: [65, 59, 80],
    fill: false,
    borderColor: 'rgb(75, 192, 192)',
    tension: 0.1
  }]
},
options: {
  responsive: true,
  maintainAspectRatio: true, // Allows height adjustment
}
};


chart:any; 
chart1:any;
chart2:any;
chart3:any;


  ngOnInit(): void {
   this.titleService.setTitle('DashBoard');
  this.chart=new Chart('MyChart',this.config);
  this.chart1=new Chart('MyChart1',this.config1); 
  this.chart2=new Chart('MyChart2',this.config2); 
  this.chart3=new Chart('MyChart3',this.config3); 
  }

  constructor(private titleService: Title) {}
}

