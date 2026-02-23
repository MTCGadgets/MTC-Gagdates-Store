import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter } from 'lucide-react';
import { ProductCard } from './ProductCard';

// Product data with 20% reduced prices
const products = [
  // iPhone 11 Series
  { id: 1, series: '11', name: 'iPhone 11 64GB', storage: '64GB', price: 4800, image: 'https://images.unsplash.com/photo-1574763793553-b710f022aca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMSUyMFBybyUyMGJsYWNrfGVufDF8fHx8MTc3MTg2Njg3MHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'i11' },
  { id: 2, series: '11', name: 'iPhone 11 128GB', storage: '128GB', price: 5360, image: 'https://images.unsplash.com/photo-1574763793553-b710f022aca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMSUyMFBybyUyMGJsYWNrfGVufDF8fHx8MTc3MTg2Njg3MHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'i11' },
  { id: 3, series: '11', name: 'iPhone 11 Pro 64GB', storage: '64GB', price: 6000, image: 'https://images.unsplash.com/photo-1574763793553-b710f022aca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMSUyMFBybyUyMGJsYWNrfGVufDF8fHx8MTc3MTg2Njg3MHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'i11 Pro' },
  { id: 4, series: '11', name: 'iPhone 11 Pro 256GB', storage: '256GB', price: 6240, image: 'https://images.unsplash.com/photo-1574763793553-b710f022aca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMSUyMFBybyUyMGJsYWNrfGVufDF8fHx8MTc3MTg2Njg3MHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'i11 Pro' },
  { id: 5, series: '11', name: 'iPhone 11 Pro Max 64GB', storage: '64GB', price: 6800, image: 'https://images.unsplash.com/photo-1574763793553-b710f022aca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMSUyMFBybyUyMGJsYWNrfGVufDF8fHx8MTc3MTg2Njg3MHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'i11 Pro Max' },
  { id: 6, series: '11', name: 'iPhone 11 Pro Max 256GB', storage: '256GB', price: 7200, image: 'https://images.unsplash.com/photo-1574763793553-b710f022aca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMSUyMFBybyUyMGJsYWNrfGVufDF8fHx8MTc3MTg2Njg3MHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'i11 Pro Max' },

  // iPhone 12 Series
  { id: 7, series: '12', name: 'iPhone 12 64GB', storage: '64GB', price: 5520, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMiUyMGJsYWNrJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzE4NjY4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i12' },
  { id: 8, series: '12', name: 'iPhone 12 128GB', storage: '128GB', price: 6080, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMiUyMGJsYWNrJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzE4NjY4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i12' },
  { id: 9, series: '12', name: 'iPhone 12 Pro 128GB', storage: '128GB', price: 6640, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMiUyMGJsYWNrJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzE4NjY4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i12 Pro' },
  { id: 10, series: '12', name: 'iPhone 12 Pro 256GB', storage: '256GB', price: 7600, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMiUyMGJsYWNrJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzE4NjY4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i12 Pro' },
  { id: 11, series: '12', name: 'iPhone 12 Pro Max 128GB', storage: '128GB', price: 8400, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMiUyMGJsYWNrJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzE4NjY4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i12 Pro Max' },
  { id: 12, series: '12', name: 'iPhone 12 Pro Max 256GB', storage: '256GB', price: 10080, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMiUyMGJsYWNrJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzE4NjY4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i12 Pro Max' },

  // iPhone 13 Series
  { id: 13, series: '13', name: 'iPhone 13 128GB', storage: '128GB', price: 7040, image: 'https://images.unsplash.com/photo-1643858527913-16e06986db32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMyUyMFBybyUyMFNpZXJyYSUyMGJsdWV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i13' },
  { id: 14, series: '13', name: 'iPhone 13 256GB', storage: '256GB', price: 7760, image: 'https://images.unsplash.com/photo-1643858527913-16e06986db32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMyUyMFBybyUyMFNpZXJyYSUyMGJsdWV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i13' },
  { id: 15, series: '13', name: 'iPhone 13 Pro 128GB', storage: '128GB', price: 10000, image: 'https://images.unsplash.com/photo-1643858527913-16e06986db32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMyUyMFBybyUyMFNpZXJyYSUyMGJsdWV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i13 Pro' },
  { id: 16, series: '13', name: 'iPhone 13 Pro 256GB', storage: '256GB', price: 9440, image: 'https://images.unsplash.com/photo-1643858527913-16e06986db32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMyUyMFBybyUyMFNpZXJyYSUyMGJsdWV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i13 Pro' },
  { id: 17, series: '13', name: 'iPhone 13 Pro 512GB', storage: '512GB', price: 10400, image: 'https://images.unsplash.com/photo-1643858527913-16e06986db32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMyUyMFBybyUyMFNpZXJyYSUyMGJsdWV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i13 Pro' },
  { id: 18, series: '13', name: 'iPhone 13 Pro Max 128GB', storage: '128GB', price: 11200, image: 'https://images.unsplash.com/photo-1643858527913-16e06986db32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMyUyMFBybyUyMFNpZXJyYSUyMGJsdWV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i13 Pro Max' },
  { id: 19, series: '13', name: 'iPhone 13 Pro Max 256GB', storage: '256GB', price: 10800, image: 'https://images.unsplash.com/photo-1643858527913-16e06986db32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxMyUyMFBybyUyMFNpZXJyYSUyMGJsdWV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i13 Pro Max' },

  // iPhone 14 Series
  { id: 20, series: '14', name: 'iPhone 14 128GB', storage: '128GB', price: 8800, image: 'https://images.unsplash.com/photo-1664478546384-d57ffe74a78c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNCUyMFBybyUyMGRlZXAlMjBwdXJwbGV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i14' },
  { id: 21, series: '14', name: 'iPhone 14 256GB', storage: '256GB', price: 10400, image: 'https://images.unsplash.com/photo-1664478546384-d57ffe74a78c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNCUyMFBybyUyMGRlZXAlMjBwdXJwbGV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i14' },
  { id: 22, series: '14', name: 'iPhone 14 Pro 128GB', storage: '128GB', price: 10800, image: 'https://images.unsplash.com/photo-1664478546384-d57ffe74a78c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNCUyMFBybyUyMGRlZXAlMjBwdXJwbGV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i14 Pro' },
  { id: 23, series: '14', name: 'iPhone 14 Pro 256GB', storage: '256GB', price: 11200, image: 'https://images.unsplash.com/photo-1664478546384-d57ffe74a78c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNCUyMFBybyUyMGRlZXAlMjBwdXJwbGV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i14 Pro' },
  { id: 24, series: '14', name: 'iPhone 14 Pro Max 128GB', storage: '128GB', price: 12000, image: 'https://images.unsplash.com/photo-1664478546384-d57ffe74a78c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNCUyMFBybyUyMGRlZXAlMjBwdXJwbGV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i14 Pro Max' },
  { id: 25, series: '14', name: 'iPhone 14 Pro Max 256GB', storage: '256GB', price: 12480, image: 'https://images.unsplash.com/photo-1664478546384-d57ffe74a78c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNCUyMFBybyUyMGRlZXAlMjBwdXJwbGV8ZW58MXx8fHwxNzcxODY2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080', model: 'i14 Pro Max' },

  // iPhone 15 Series
  { id: 26, series: '15', name: 'iPhone 15 128GB', storage: '128GB', price: 10720, image: 'https://images.unsplash.com/photo-1695619575414-1ce52a163291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNSUyMFBybyUyMHRpdGFuaXVtfGVufDF8fHx8MTc3MTg1MzE5OHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'i15' },
  { id: 27, series: '15', name: 'iPhone 15 256GB', storage: '256GB', price: 12480, image: 'https://images.unsplash.com/photo-1695619575414-1ce52a163291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNSUyMFBybyUyMHRpdGFuaXVtfGVufDF8fHx8MTc3MTg1MzE5OHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'i15' },
  { id: 28, series: '15', name: 'iPhone 15 Pro 128GB', storage: '128GB', price: 12800, image: 'https://images.unsplash.com/photo-1695619575414-1ce52a163291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNSUyMFBybyUyMHRpdGFuaXVtfGVufDF8fHx8MTc3MTg1MzE5OHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 15 Pro' },
  { id: 29, series: '15', name: 'iPhone 15 Pro 256GB', storage: '256GB', price: 13600, image: 'https://images.unsplash.com/photo-1695619575414-1ce52a163291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNSUyMFBybyUyMHRpdGFuaXVtfGVufDF8fHx8MTc3MTg1MzE5OHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 15 Pro' },
  { id: 30, series: '15', name: 'iPhone 15 Pro Max 256GB', storage: '256GB', price: 14960, image: 'https://images.unsplash.com/photo-1695619575414-1ce52a163291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNSUyMFBybyUyMHRpdGFuaXVtfGVufDF8fHx8MTc3MTg1MzE5OHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 15 Pro Max' },
  { id: 31, series: '15', name: 'iPhone 15 Pro Max 512GB', storage: '512GB', price: 17600, image: 'https://images.unsplash.com/photo-1695619575414-1ce52a163291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNSUyMFBybyUyMHRpdGFuaXVtfGVufDF8fHx8MTc3MTg1MzE5OHww&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 15 Pro Max' },

  // iPhone 16 Series
  { id: 32, series: '16', name: 'iPhone 16 128GB', storage: '128GB', price: 13600, image: 'https://images.unsplash.com/photo-1730036900477-09391e7a5414?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNiUyMFBybyUyME1heHxlbnwxfHx8fDE3NzE4NjY4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 16' },
  { id: 33, series: '16', name: 'iPhone 16 Pro 128GB', storage: '128GB', price: 16800, image: 'https://images.unsplash.com/photo-1730036900477-09391e7a5414?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNiUyMFBybyUyME1heHxlbnwxfHx8fDE3NzE4NjY4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 16 Pro' },
  { id: 34, series: '16', name: 'iPhone 16 Pro Max 256GB', storage: '256GB', price: 20560, image: 'https://images.unsplash.com/photo-1730036900477-09391e7a5414?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNiUyMFBybyUyME1heHxlbnwxfHx8fDE3NzE4NjY4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 16 Pro Max' },
  { id: 35, series: '16', name: 'iPhone 16 Pro Max 512GB', storage: '512GB', price: 22400, image: 'https://images.unsplash.com/photo-1730036900477-09391e7a5414?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNiUyMFBybyUyME1heHxlbnwxfHx8fDE3NzE4NjY4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 16 Pro Max' },

  // iPhone 17 Series
  { id: 36, series: '17', name: 'iPhone 17 128GB', storage: '128GB', price: 17600, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXRlc3QlMjBpUGhvbmUlMjBibGFjayUyMGdsb3NzeXxlbnwxfHx8fDE3NzE4NjY4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 17' },
  { id: 37, series: '17', name: 'iPhone 17 256GB', storage: '256GB', price: 19200, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXRlc3QlMjBpUGhvbmUlMjBibGFjayUyMGdsb3NzeXxlbnwxfHx8fDE3NzE4NjY4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 17' },
  { id: 38, series: '17', name: 'iPhone 17 Pro 256GB', storage: '256GB', price: 20800, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXRlc3QlMjBpUGhvbmUlMjBibGFjayUyMGdsb3NzeXxlbnwxfHx8fDE3NzE4NjY4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 17 Pro' },
  { id: 39, series: '17', name: 'iPhone 17 Pro 512GB', storage: '512GB', price: 22400, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXRlc3QlMjBpUGhvbmUlMjBibGFjayUyMGdsb3NzeXxlbnwxfHx8fDE3NzE4NjY4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 17 Pro' },
  { id: 40, series: '17', name: 'iPhone 17 Pro Max 256GB', storage: '256GB', price: 24560, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXRlc3QlMjBpUGhvbmUlMjBibGFjayUyMGdsb3NzeXxlbnwxfHx8fDE3NzE4NjY4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 17 Pro Max' },
  { id: 41, series: '17', name: 'iPhone 17 Pro Max 512GB', storage: '512GB', price: 26400, image: 'https://images.unsplash.com/photo-1611120159972-050e0fbb7ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXRlc3QlMjBpUGhvbmUlMjBibGFjayUyMGdsb3NzeXxlbnwxfHx8fDE3NzE4NjY4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', model: 'iPhone 17 Pro Max' },
];

const seriesOptions = ['All', '11', '12', '13', '14', '15', '16', '17'];

export function ProductCatalog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeries, setSelectedSeries] = useState('All');
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeries = selectedSeries === 'All' || product.series === selectedSeries;
    return matchesSearch && matchesSeries;
  });

  return (
    <section id="products" ref={ref} className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Our Collection
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Browse our extensive selection of iPhones at incredible prices
          </p>
        </div>

        {/* Filters */}
        <div className={`mb-12 ${isVisible ? 'animate-fade-in-up animation-delay-200' : 'opacity-0'}`}>
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search iPhones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>

          {/* Series Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {seriesOptions.map((series) => (
              <button
                key={series}
                onClick={() => setSelectedSeries(series)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedSeries === series
                    ? 'bg-gradient-to-r from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-500/50'
                    : 'bg-white/5 backdrop-blur-sm border border-white/10 text-gray-300 hover:bg-white/10 hover:border-blue-500/50'
                }`}
              >
                {series === 'All' ? 'All Series' : `iPhone ${series}`}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} isVisible={isVisible} />
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No products found matching your criteria</p>
          </div>
        )}
      </div>
    </section>
  );
}
