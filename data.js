const mockData = {
    "1": [
        // --- SPEED MATH: SIMPLIFICATION (1-10) ---
        { text: "1. 45% of 600 + ? = 320", options: ["50", "60", "40", "70", "30"], correct: 0 },
        { text: "2. √(729) + √(1024) = ? + 15", options: ["44", "42", "46", "40", "48"], correct: 0 },
        { text: "3. 12.5% of 800 + 37.5% of 400 = ?", options: ["250", "280", "240", "260", "300"], correct: 0 },
        { text: "4. (15 * 12) ÷ 5 + 44 = ?²", options: ["10", "8", "9", "7", "6"], correct: 1 },
        { text: "5. 784 ÷ 16 + 12 * 15 - ? = 150", options: ["79", "83", "67", "75", "81"], correct: 0 },
        { text: "6. 3/8 of 160 + 2/5 of 250 = ?", options: ["140", "160", "180", "150", "170"], correct: 1 },
        { text: "7. 18 * 14 - 12 * 15 = ?", options: ["72", "62", "82", "52", "42"], correct: 0 },
        { text: "8. 65% of 200 + 35% of 400 = ?", options: ["250", "270", "260", "240", "280"], correct: 1 },
        { text: "9. 12² + 13² - 11² = ?", options: ["192", "202", "182", "172", "212"], correct: 1 },
        { text: "10. (2/3) * (6/7) * 105 = ?", options: ["50", "60", "70", "80", "40"], correct: 1 },

        // --- SPEED MATH: NUMBER SERIES (11-13) ---
        { text: "11. 12, 13, 22, 47, 96, ?", options: ["177", "166", "184", "192", "201"], correct: 0 },
        { text: "12. 5, 11, 23, 47, 95, ?", options: ["191", "189", "193", "187", "195"], correct: 0 },
        { text: "13. 8, 4, 4, 6, 12, ?", options: ["24", "30", "36", "42", "48"], correct: 1 },

        // --- SPEED MATH: QUADRATIC EQUATIONS (14-15) ---
        { text: "14. I. x² - 7x + 12 = 0\nII. y² - 9y + 20 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },
        { text: "15. I. x² + 5x + 6 = 0\nII. y² + 7y + 12 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },

        // --- DATA INTERPRETATION: TABLE (16-20) ---
        { text: "16. (DI) Table: Sales of A=200, B=300, C=500. Average sales of A, B, C?", options: ["300", "333.3", "400", "350", "450"], correct: 1 },
        { text: "17. (DI) If Sales of D is 20% more than A (200), find D's sales.", options: ["220", "240", "250", "260", "230"], correct: 1 },
        { text: "18. (DI) Ratio of Sales B (300) to Sales C (500) is?", options: ["3:5", "2:3", "5:3", "3:4", "1:2"], correct: 0 },
        { text: "19. (DI) Total sales of A, B, C is what % of 2000?", options: ["40%", "50%", "60%", "45%", "55"], correct: 1 },
        { text: "20. (DI) Difference between average of (A,B) and C is?", options: ["250", "200", "300", "150", "100"], correct: 0 },

        // --- ARITHMETIC WORD PROBLEMS (21-35) ---
        { text: "21. A sum doubles in 8 years at SI. Find the rate of interest.", options: ["12.5%", "10%", "15%", "8%", "11.5%"], correct: 0 },
        { text: "22. A can do work in 10 days, B in 15 days. Together they do it in?", options: ["6 days", "5 days", "8 days", "7 days", "4 days"], correct: 0 },
        { text: "23. Ratio of Milk:Water is 4:1. If 5L water added, ratio is 2:1. Initial Milk?", options: ["10L", "20L", "15L", "25L", "30L"], correct: 1 },
        { text: "24. A train 200m long crosses a pole in 10s. Speed in km/h?", options: ["72", "80", "60", "90", "50"], correct: 0 },
        { text: "25. CP of 20 articles = SP of 15. Profit %?", options: ["33.33%", "25%", "20%", "30%", "15%"], correct: 0 },
        { text: "26. Average age of 3 friends is 20. If ratio is 2:3:5, find oldest age.", options: ["30", "20", "40", "25", "35"], correct: 0 },
        { text: "27. Perimeter of square is 40cm. Find its area.", options: ["100", "80", "120", "144", "64"], correct: 0 },
        { text: "28. Boat speed 12km/hr, Stream speed 2km/hr. Downstream speed?", options: ["14", "10", "12", "16", "8"], correct: 0 },
        { text: "29. P and Q start a business with 2000 and 3000. Profit ratio after 1 year?", options: ["2:3", "3:2", "4:5", "1:1", "5:6"], correct: 0 },
        { text: "30. A shopkeeper gives 20% discount on 500 MRP. Selling Price?", options: ["400", "450", "380", "420", "350"], correct: 0 },
        { text: "31. Difference between CI and SI on 1000 for 2 years at 10%?", options: ["10", "20", "15", "5", "25"], correct: 0 },
        { text: "32. Radius of a circle is 7cm. Area?", options: ["154", "44", "144", "164", "134"], correct: 0 },
        { text: "33. Speed of a car is 54 km/h. Its speed in m/s is?", options: ["15", "10", "20", "25", "12"], correct: 0 },
        { text: "34. A box has 5 red and 3 blue balls. Prob. of picking 1 red ball?", options: ["5/8", "3/8", "1/2", "1/4", "5/3"], correct: 0 },
        { text: "35. Side of a cube is 4cm. Its volume is?", options: ["64", "16", "32", "48", "12"], correct: 0 }
    ],

    "2": [
        // --- SPEED MATH: SIMPLIFICATION (1-12) ---
        { text: "1. 120% of 500 + 30% of 1500 = ?", options: ["1050", "1150", "950", "1250", "1000"], correct: 0 },
        { text: "2. (1.5 * 12) + (2.5 * 16) = ?", options: ["54", "58", "60", "62", "48"], correct: 1 },
        { text: "3. √(225) * 4 + √(144) = ?²", options: ["6", "7", "8", "9", "10"], correct: 2 },
        { text: "4. 3/4 of 160 + 5/8 of 320 = ?", options: ["320", "300", "280", "340", "350"], correct: 0 },
        { text: "5. (45 * 10) ÷ 25 + 132 = ?", options: ["140", "150", "160", "170", "180"], correct: 1 },
        { text: "6. 15² - 14² + 13² = ?", options: ["198", "200", "186", "172", "190"], correct: 0 },
        { text: "7. 0.25 * 800 + 0.5 * 400 = ?", options: ["350", "400", "300", "450", "500"], correct: 1 },
        { text: "8. 18 * 5 - 12 * 4 = √?", options: ["1764", "1600", "1444", "1521", "1849"], correct: 0 },
        { text: "9. 5/9 of 270 + 3/7 of 210 = ?", options: ["240", "250", "260", "230", "210"], correct: 0 },
        { text: "10. 480 ÷ 12 + 150 ÷ 5 = ?", options: ["60", "70", "80", "90", "100"], correct: 1 },
        { text: "11. 22% of 400 + ?% of 200 = 150", options: ["31", "35", "40", "28", "25"], correct: 0 },
        { text: "12. 16 * 1.5 + 24 * 0.5 = ?", options: ["32", "34", "36", "38", "40"], correct: 2 },

        // --- SPEED MATH: NUMBER SERIES (13-17) ---
        { text: "13. 4, 9, 19, 39, 79, ?", options: ["159", "149", "169", "150", "139"], correct: 0 }, // Logic: *2+1
        { text: "14. 100, 90, 70, 40, ?", options: ["0", "10", "20", "5", "15"], correct: 0 }, // Logic: -10, -20, -30, -40
        { text: "15. 2, 3, 5, 7, 11, ?", options: ["12", "13", "14", "15", "17"], correct: 1 }, // Logic: Prime Numbers
        { text: "16. 5, 6, 14, 45, ?", options: ["184", "180", "190", "175", "160"], correct: 0 }, // Logic: *1+1, *2+2, *3+3...
        { text: "17. 1, 8, 27, 64, ?", options: ["100", "125", "144", "81", "121"], correct: 1 }, // Logic: Cubes 1³, 2³, 3³...

        // --- SPEED MATH: QUADRATIC EQUATIONS (18-20) ---
        { text: "18. I. x² - 9x + 20 = 0\nII. y² - 11y + 30 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },
        { text: "19. I. x² + 6x + 9 = 0\nII. y² + 8y + 16 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² - 1 = 0\nII. y² - 5y + 6 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 1 },

        // --- ARITHMETIC WORD PROBLEMS (21-35) ---
        { text: "21. A mixture of 60L contains milk and water in 2:1. How much water is there?", options: ["20L", "30L", "40L", "15L", "25L"], correct: 0 },
        { text: "22. Sum of ages of A and B is 40 years. 5 years ago, A was 3 times as old as B. Find A's current age.", options: ["25", "27.5", "30", "32.5", "22.5"], correct: 1 },
        { text: "23. If the ratio of CP to SP is 4:5, find the profit percentage.", options: ["20%", "25%", "30%", "15%", "10%"], correct: 1 },
        { text: "24. A can finish a work in 20 days. B can do it in 30 days. In how many days can they do it together?", options: ["10", "12", "15", "18", "25"], correct: 1 },
        { text: "25. A train 100m long passes a bridge 150m long in 25 seconds. Find speed in m/s.", options: ["10", "12", "8", "15", "20"], correct: 0 },
        { text: "26. Simple Interest on 2000 for 2 years at 5% per annum is?", options: ["200", "100", "150", "250", "300"], correct: 0 },
        { text: "27. The average of 7 consecutive numbers is 20. The largest of these numbers is?", options: ["20", "21", "22", "23", "24"], correct: 3 },
        { text: "28. A boat travels 24km downstream in 2 hours and 24km upstream in 3 hours. Speed of stream?", options: ["2 km/h", "3 km/h", "4 km/h", "1 km/h", "5 km/h"], correct: 0 },
        { text: "29. If 15% of a number is 45, what is 40% of that number?", options: ["120", "150", "100", "80", "90"], correct: 0 },
        { text: "30. The length of a rectangle is twice its breadth. If perimeter is 60cm, find area.", options: ["200", "150", "100", "250", "180"], correct: 0 },
        { text: "31. A person saves 20% of his income. If his income is 15000, find his expenditure.", options: ["12000", "3000", "10000", "11000", "9000"], correct: 0 },
        { text: "32. Two numbers are in ratio 3:5. If their sum is 80, find the larger number.", options: ["50", "30", "40", "60", "45"], correct: 0 },
        { text: "33. A shopkeeper marks up his goods by 20% and then gives a 10% discount. Overall profit%?", options: ["8%", "10%", "12%", "5%", "15%"], correct: 0 },
        { text: "34. In a class of 50 students, 40% are girls. Find the number of boys.", options: ["20", "30", "25", "35", "15"], correct: 1 },
        { text: "35. Find the probability of drawing a King from a well-shuffled pack of 52 cards.", options: ["1/13", "1/52", "4/13", "1/26", "1/4"], correct: 0 }
    ],
    "3": [
        // --- SPEED MATH: SIMPLIFICATION (1-12) ---
        { text: "1. 14.5% of 600 + 15.5% of 400 = ?", options: ["145", "149", "152", "150", "142"], correct: 1 },
        { text: "2. (2/5) of 250 + (3/8) of 640 = ? + 140", options: ["100", "200", "120", "150", "80"], correct: 0 },
        { text: "3. 18² + 12² - 15² = ?", options: ["243", "250", "225", "233", "261"], correct: 0 },
        { text: "4. (√784 + √576) ÷ 2 = √?", options: ["25", "625", "100", "400", "16"], correct: 1 },
        { text: "5. 125 * 8 ÷ 25 + 160 = ?", options: ["200", "220", "180", "190", "210"], correct: 0 },
        { text: "6. 45% of 800 - 25% of 600 = ?", options: ["210", "220", "200", "230", "190"], correct: 0 },
        { text: "7. 16 * 15 + 240 ÷ 12 = ?", options: ["260", "250", "240", "270", "280"], correct: 0 },
        { text: "8. 0.8 * 150 + 0.4 * 250 = ?", options: ["200", "210", "220", "230", "240"], correct: 2 },
        { text: "9. 13 * 11 + 17 * 3 = ?²", options: ["12", "13", "14", "15", "16"], correct: 2 },
        { text: "10. 720 ÷ 18 * 5 + 100 = ?", options: ["300", "250", "400", "350", "200"], correct: 0 },
        { text: "11. 3/5 of 4/7 of 350 = ?", options: ["110", "120", "130", "140", "100"], correct: 1 },
        { text: "12. 120% of 250 - 50 = ?", options: ["250", "240", "260", "230", "300"], correct: 0 },

        // --- SPEED MATH: MISSING NUMBER SERIES (13-17) ---
        { text: "13. 1, 3, 7, 15, 31, ?", options: ["61", "62", "63", "64", "65"], correct: 2 }, // Logic: *2+1
        { text: "14. 500, 480, 440, 380, 300, ?", options: ["200", "220", "180", "240", "250"], correct: 0 }, // Logic: -20, -40, -60, -80, -100
        { text: "15. 2, 6, 30, 210, ?", options: ["2310", "2100", "1890", "2520", "2400"], correct: 0 }, // Logic: *3, *5, *7, *11 (Primes)
        { text: "16. 10, 11, 15, 24, 40, ?", options: ["65", "60", "70", "75", "80"], correct: 0 }, // Logic: +1², +2², +3², +4², +5²
        { text: "17. 8, 4, 4, 6, 12, ?", options: ["24", "30", "36", "42", "48"], correct: 1 }, // Logic: *0.5, *1, *1.5, *2, *2.5

        // --- SPEED MATH: QUADRATIC EQUATIONS (18-20) ---
        { text: "18. I. x² - 13x + 40 = 0\nII. y² - 15y + 56 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 1 },
        { text: "19. I. x² + 10x + 24 = 0\nII. y² + 7y + 12 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },
        { text: "20. I. x² - 25 = 0\nII. y = √25", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC WORD PROBLEMS (21-35) ---
        { text: "21. A and B start a partnership. A invests 5000 for 12 months, B invests 8000 for 6 months. Profit ratio?", options: ["5:4", "4:5", "1:1", "5:8", "8:5"], correct: 0 },
        { text: "22. A boat goes 30km upstream in 3 hours and 60km downstream in 3 hours. Speed of the boat in still water?", options: ["12 km/h", "15 km/h", "10 km/h", "18 km/h", "20 km/h"], correct: 1 },
        { text: "23. A tank is filled by Pipe A in 5 hours and Pipe B in 10 hours. If Pipe C can empty it in 20 hours, how long to fill with all three open?", options: ["4 h", "5 h", "3.5 h", "4.25 h", "6 h"], correct: 0 },
        { text: "24. In how many ways can the letters of the word 'CAT' be arranged?", options: ["3", "6", "9", "12", "5"], correct: 1 },
        { text: "25. A sum of 4000 at 10% Compound Interest for 2 years becomes?", options: ["4800", "4840", "4400", "4920", "5000"], correct: 1 },
        { text: "26. The ratio of income of A and B is 5:4 and their expenditure ratio is 3:2. If each saves 800, find A's income.", options: ["2000", "1600", "2400", "1800", "2200"], correct: 0 },
        { text: "27. A shopkeeper allows a 10% discount and still makes a 20% profit. If MRP is 400, find CP.", options: ["300", "320", "280", "350", "250"], correct: 0 },
        { text: "28. A train 250m long crosses a man running at 5 km/h in the same direction in 20s. Speed of train?", options: ["45 km/h", "50 km/h", "55 km/h", "40 km/h", "60 km/h"], correct: 1 },
        { text: "29. 4 years ago, age of A was twice B. If sum of their current ages is 44, find B's current age.", options: ["14", "16", "18", "20", "22"], correct: 1 },
        { text: "30. A cube of side 6cm is melted to form small cubes of side 2cm. How many cubes?", options: ["9", "18", "27", "36", "54"], correct: 2 },
        { text: "31. Average of 10 items is 50. If one item 100 is replaced by 60, find new average.", options: ["46", "48", "44", "45", "47"], correct: 0 },
        { text: "32. CP of 12 apples is equal to SP of 10 apples. Profit%?", options: ["20%", "25%", "15%", "10%", "30%"], correct: 0 },
        { text: "33. If 30% of A = 40% of B, then A:B is?", options: ["3:4", "4:3", "9:16", "16:9", "1:1"], correct: 1 },
        { text: "34. A bag contains 4 Red and 6 Black balls. Two balls are drawn at random. Prob. both are Red?", options: ["2/15", "4/15", "1/15", "2/5", "1/5"], correct: 2 },
        { text: "35. A diagonal of a square is 10√2 cm. Find its Perimeter.", options: ["40 cm", "20 cm", "30 cm", "50 cm", "60 cm"], correct: 0 }
    ],
    "4": [
        // --- SPEED MATH: SIMPLIFICATION (1-12) ---
        { text: "1. 20% of 800 + 40% of 200 = ?", options: ["240", "220", "200", "260", "250"], correct: 0 },
        { text: "2. √(400) + √(900) - √(100) = ?", options: ["30", "40", "50", "20", "60"], correct: 1 },
        { text: "3. 15 * 4 + 12 * 5 = ? + 40", options: ["60", "70", "80", "90", "100"], correct: 2 },
        { text: "4. (250 + 350) ÷ 12 = ?", options: ["40", "50", "45", "55", "60"], correct: 1 },
        { text: "5. 1/2 of 1/4 of 800 = ?", options: ["100", "50", "150", "200", "250"], correct: 1 },
        { text: "6. 12² - 10² + 8² = ?", options: ["108", "112", "96", "100", "120"], correct: 0 },
        { text: "7. 180 ÷ 9 * 5 = ?", options: ["100", "90", "80", "110", "120"], correct: 0 },
        { text: "8. 75% of 400 + 25% of 800 = ?", options: ["400", "500", "450", "550", "600"], correct: 1 },
        { text: "9. 14 * 5 - 20 = √?", options: ["2500", "3600", "1600", "4900", "900"], correct: 0 },
        { text: "10. 0.5 * 40 + 0.2 * 50 = ?", options: ["25", "30", "35", "20", "40"], correct: 1 },
        { text: "11. 2/3 of 90 + 3/4 of 80 = ?", options: ["100", "110", "120", "130", "140"], correct: 2 },
        { text: "12. 50% of ? = 175", options: ["300", "350", "400", "450", "250"], correct: 1 },

        // --- SPEED MATH: NUMBER SERIES (13-17) ---
        { text: "13. 5, 10, 15, 20, 25, ?", options: ["30", "35", "40", "45", "50"], correct: 0 }, 
        { text: "14. 2, 4, 8, 16, 32, ?", options: ["48", "60", "64", "72", "80"], correct: 2 }, 
        { text: "15. 100, 95, 85, 70, 50, ?", options: ["20", "25", "30", "15", "10"], correct: 1 }, // Logic: -5, -10, -15, -20, -25
        { text: "16. 1, 4, 9, 16, 25, ?", options: ["30", "35", "36", "40", "49"], correct: 2 }, // Logic: Squares
        { text: "17. 10, 20, 40, 70, 110, ?", options: ["150", "160", "170", "180", "140"], correct: 1 }, // Logic: +10, +20, +30, +40, +50

        // --- SPEED MATH: QUADRATIC EQUATIONS (18-20) ---
        { text: "18. I. x² - 3x + 2 = 0\nII. y² - 5y + 6 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 1 },
        { text: "19. I. x² = 16\nII. y² = 25", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "20. I. x + y = 10\nII. x - y = 2", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },

        // --- ARITHMETIC WORD PROBLEMS (21-35) ---
        { text: "21. CP of an item is 400. Profit is 20%. Find Selling Price.", options: ["460", "480", "500", "440", "520"], correct: 1 },
        { text: "22. The ratio of boys and girls in a class of 60 is 2:1. Number of girls?", options: ["20", "30", "40", "15", "25"], correct: 0 },
        { text: "23. A car covers 120 km in 3 hours. Speed in km/h?", options: ["30", "40", "50", "60", "45"], correct: 1 },
        { text: "24. A can do a work in 10 days and B in 10 days. Together they do it in?", options: ["2 days", "5 days", "7 days", "4 days", "6 days"], correct: 1 },
        { text: "25. Simple Interest on 1000 at 5% for 2 years?", options: ["50", "100", "150", "200", "250"], correct: 1 },
        { text: "26. Area of a square is 64. Find its perimeter.", options: ["24", "28", "32", "36", "40"], correct: 2 },
        { text: "27. Average of 10, 20, 30, 40, 50?", options: ["20", "25", "30", "35", "40"], correct: 2 },
        { text: "28. A boat speed is 10 km/h and stream is 2 km/h. Upstream speed?", options: ["12", "8", "10", "6", "14"], correct: 1 },
        { text: "29. 10% of 500 is equal to what % of 200?", options: ["20%", "25%", "30%", "15%", "10%"], correct: 1 },
        { text: "30. A train 150m long crosses a pole in 15 seconds. Speed in m/s?", options: ["10", "15", "20", "25", "5"], correct: 0 },
        { text: "31. Sum of ages of A and B is 30. A is 4 years older than B. Age of B?", options: ["11", "13", "15", "17", "12"], correct: 1 },
        { text: "32. A bag has 10 black and 10 white balls. Probability of picking a black ball?", options: ["1/2", "1/4", "1/10", "1", "0"], correct: 0 },
        { text: "33. If 5x = 100, then 2x + 10 = ?", options: ["40", "50", "60", "70", "30"], correct: 1 },
        { text: "34. Diameter of a circle is 14cm. Find its radius.", options: ["14", "21", "7", "28", "3.5"], correct: 2 },
        { text: "35. A man buys a shirt for 500 and gets a 10% discount. Price paid?", options: ["400", "450", "480", "490", "420"], correct: 1 }
    ],
    "5": [
        // --- SPEED MATH: SIMPLIFICATION (1-12) ---
        { text: "1. 30% of 900 + 10% of 700 = ?", options: ["320", "340", "360", "300", "280"], correct: 1 },
        { text: "2. √(625) - √(225) + 10 = ?", options: ["10", "15", "20", "25", "30"], correct: 2 },
        { text: "3. 14 * 3 + 18 * 2 = ?", options: ["72", "78", "80", "84", "68"], correct: 1 },
        { text: "4. (400 + 160) ÷ 8 = ?", options: ["60", "70", "80", "90", "50"], correct: 1 },
        { text: "5. 1/5 of 1/2 of 1000 = ?", options: ["100", "50", "150", "200", "250"], correct: 0 },
        { text: "6. 15² - 5² = ? * 10", options: ["15", "20", "25", "10", "30"], correct: 1 },
        { text: "7. 240 ÷ 12 * 4 = ?", options: ["80", "60", "100", "120", "40"], correct: 0 },
        { text: "8. 60% of 500 - 40% of 300 = ?", options: ["150", "160", "180", "200", "140"], correct: 2 },
        { text: "9. 12 * 6 + 28 = √?", options: ["100", "1000", "10000", "8100", "12100"], correct: 2 },
        { text: "10. 0.4 * 200 + 0.1 * 800 = ?", options: ["140", "150", "160", "170", "180"], correct: 2 },
        { text: "11. 3/4 of 120 + 1/3 of 90 = ?", options: ["100", "110", "120", "130", "140"], correct: 2 },
        { text: "12. 25% of ? = 60", options: ["200", "240", "220", "260", "180"], correct: 1 },

        // --- SPEED MATH: NUMBER SERIES (13-17) ---
        { text: "13. 3, 6, 9, 12, 15, ?", options: ["18", "21", "24", "20", "22"], correct: 0 }, 
        { text: "14. 1, 3, 9, 27, 81, ?", options: ["162", "243", "200", "250", "300"], correct: 1 }, 
        { text: "15. 50, 48, 44, 38, 30, ?", options: ["20", "18", "22", "24", "16"], correct: 0 }, // Logic: -2, -4, -6, -8, -10
        { text: "16. 10, 15, 25, 40, 60, ?", options: ["80", "85", "90", "75", "95"], correct: 1 }, // Logic: +5, +10, +15, +20, +25
        { text: "17. 100, 200, 400, 800, ?", options: ["1200", "1400", "1600", "1800", "1000"], correct: 2 }, // Logic: *2

        // --- SPEED MATH: QUADRATIC EQUATIONS (18-20) ---
        { text: "18. I. x² = 9\nII. y² = 16", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "19. I. x² - 4 = 0\nII. y - 2 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },
        { text: "20. I. x + y = 20\nII. x = 12", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },

        // --- ARITHMETIC WORD PROBLEMS (21-35) ---
        { text: "21. CP is 1000. Profit is 10%. Find Selling Price.", options: ["1100", "1050", "1200", "1150", "1010"], correct: 0 },
        { text: "22. The ratio of A and B's money is 3:5. If total is 800, find A's share.", options: ["300", "500", "400", "200", "600"], correct: 0 },
        { text: "23. Speed of a bike is 60 km/h. Distance in 2.5 hours?", options: ["120 km", "150 km", "180 km", "140 km", "160 km"], correct: 1 },
        { text: "24. A can do work in 12 days. B is twice as fast as A. Days for B?", options: ["24", "6", "12", "18", "4"], correct: 1 },
        { text: "25. Simple Interest on 500 at 10% for 1 year?", options: ["50", "100", "25", "75", "60"], correct: 0 },
        { text: "26. Side of a square is 5. Find its Area.", options: ["20", "25", "30", "15", "10"], correct: 1 },
        { text: "27. Average of first 5 natural numbers (1,2,3,4,5)?", options: ["2", "3", "4", "2.5", "3.5"], correct: 1 },
        { text: "28. Boat speed is 15 km/h and stream is 3 km/h. Downstream speed?", options: ["12", "18", "15", "9", "21"], correct: 1 },
        { text: "29. 25% of 200 is what % of 500?", options: ["10%", "20%", "15%", "5%", "25%"], correct: 0 },
        { text: "30. A train crosses a 100m platform in 10s at 20 m/s. Length of train?", options: ["100m", "200m", "50m", "150m", "300m"], correct: 0 },
        { text: "31. Sum of two numbers is 50. Difference is 10. Larger number?", options: ["25", "30", "35", "40", "20"], correct: 1 },
        { text: "32. Probability of drawing a Red card from a deck of 52?", options: ["1/2", "1/4", "1/13", "1/52", "2/13"], correct: 0 },
        { text: "33. If 4x + 4 = 20, find x.", options: ["4", "5", "3", "6", "2"], correct: 0 },
        { text: "34. Area of a rectangle with length 10 and breadth 5?", options: ["15", "50", "30", "25", "100"], correct: 1 },
        { text: "35. A man marks an item of 100 at 120. Discount of 10%. SP?", options: ["108", "110", "112", "105", "100"], correct: 0 }
    ],
    "6": [
        // --- SPEED MATH: SIMPLIFICATION (1-12) ---
        { text: "1. 12.5% of 1600 + 37.5% of 800 = ?", options: ["500", "450", "480", "520", "550"], correct: 0 },
        { text: "2. √(1296) + √(1521) = ?² + 15", options: ["6", "7", "8", "9", "5"], correct: 2 },
        { text: "3. (14 * 15) - (12 * 12) = √? + 50", options: ["256", "144", "225", "196", "100"], correct: 0 },
        { text: "4. (4.5 * 20) + (1.5 * 60) = ? * 5", options: ["36", "40", "32", "45", "30"], correct: 0 },
        { text: "5. 4/7 of 441 + 2/9 of 243 = ?", options: ["306", "298", "312", "300", "290"], correct: 0 },
        { text: "6. 18² - 13² + 11² = ?", options: ["276", "280", "264", "256", "290"], correct: 0 },
        { text: "7. 120% of 450 + 50% of ? = 600", options: ["120", "140", "150", "100", "110"], correct: 0 },
        { text: "8. 3600 ÷ 15 * 3 - 500 = ?", options: ["220", "240", "200", "180", "250"], correct: 0 },
        { text: "9. (0.5 * 12 * 15) ÷ 3 = ?", options: ["30", "25", "45", "35", "40"], correct: 0 },
        { text: "10. 15 * 11 + 13 * 9 = ?", options: ["282", "272", "292", "262", "252"], correct: 0 },
        { text: "11. 2/5 of 1/3 of ? = 40", options: ["300", "600", "450", "200", "150"], correct: 0 },
        { text: "12. √441 + √484 - √121 = ?", options: ["32", "30", "34", "36", "28"], correct: 0 },

        // --- SPEED MATH: NUMBER SERIES (13-17) ---
        { text: "13. 7, 8, 18, 57, 232, ?", options: ["1165", "1160", "1170", "1150", "1140"], correct: 0 }, // *1+1, *2+2...
        { text: "14. 121, 144, 169, 196, 225, ?", options: ["256", "289", "324", "240", "270"], correct: 0 }, // Squares
        { text: "15. 10, 14, 23, 39, 64, ?", options: ["100", "90", "110", "105", "115"], correct: 0 }, // +2², +3², +4²...
        { text: "16. 2, 3, 10, 39, 172, ?", options: ["885", "860", "870", "890", "850"], correct: 0 }, // *1+1², *2+2²...
        { text: "17. 5, 11, 24, 51, 106, ?", options: ["217", "215", "220", "212", "210"], correct: 0 }, // *2+1, *2+2, *2+3...

        // --- QUADRATIC EQUATIONS (18-20) ---
        { text: "18. I. x² - 11x + 30 = 0\nII. y² - 13y + 40 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "19. I. x² + 12x + 35 = 0\nII. y² + 15y + 56 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 144\nII. y = √144", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC (21-35) ---
        { text: "21. A and B started a business with 1500 and 2500. After 6 months, C joined with 3000. Profit ratio after a year?", options: ["3:5:3", "3:5:6", "1:2:3", "2:3:4", "5:3:2"], correct: 0 },
        { text: "22. In a 40L mixture, Milk:Water is 3:1. How much water to add to make it 2:1?", options: ["5L", "10L", "15L", "8L", "12L"], correct: 0 },
        { text: "23. A boat speed in still water is 15 km/h. It goes 60km downstream in 3 hours. Stream speed?", options: ["5 km/h", "4 km/h", "3 km/h", "6 km/h", "2 km/h"], correct: 0 },
        { text: "24. A can do a task in 15 days, B in 20 days. They work for 4 days then A leaves. Remaining work by B in?", options: ["10.66 days", "8 days", "12 days", "9 days", "11 days"], correct: 0 },
        { text: "25. Difference between CI and SI for 2 years at 10% on 5000 is?", options: ["50", "100", "75", "25", "60"], correct: 0 },
        { text: "26. Length of a rectangle increases by 20%, breadth decreases by 10%. % change in area?", options: ["8% increase", "10% increase", "5% decrease", "12% increase", "No change"], correct: 0 },
        { text: "27. Average of 11 results is 50. Average of first 6 is 49 and last 6 is 52. 6th result?", options: ["56", "52", "50", "48", "60"], correct: 0 },
        { text: "28. A train crosses a 300m long platform in 30s. If train length is 200m, speed in km/h?", options: ["60", "72", "50", "54", "66"], correct: 0 },
        { text: "29. P's age 5 years ago was 1/3 of his age 15 years hence. Current age?", options: ["15", "20", "25", "30", "10"], correct: 0 },
        { text: "30. Sum of 3 numbers is 98. Ratio of 1st to 2nd is 2:3 and 2nd to 3rd is 5:8. 2nd number?", options: ["30", "20", "48", "15", "25"], correct: 0 },
        { text: "31. Area of a circle is 616 sq cm. Find its circumference.", options: ["88 cm", "44 cm", "66 cm", "110 cm", "132 cm"], correct: 0 },
        { text: "32. Probability of getting a sum of 7 when rolling two dice?", options: ["1/6", "1/12", "1/36", "5/36", "1/4"], correct: 0 },
        { text: "33. If CP of 10 pens = SP of 8 pens, profit % is?", options: ["25%", "20%", "15%", "30%", "10%"], correct: 0 },
        { text: "34. Pipe A fills in 10h, Pipe B in 15h. If both open together, half the tank is filled in?", options: ["3h", "6h", "4h", "5h", "2h"], correct: 0 },
        { text: "35. A cube's total surface area is 150 sq cm. Find its volume.", options: ["125", "100", "150", "216", "64"], correct: 0 }
    ],
    "7": [
        { text: "1. (4/9) * 171 + (5/8) * 256 = ?", options: ["236", "240", "230", "225", "250"], correct: 0 },
        { text: "2. 18 * 2.5 + 12 * 4.5 = ?", options: ["99", "90", "105", "110", "95"], correct: 0 },
        { text: "3. √(576) + √(676) = ? + 10", options: ["40", "38", "42", "44", "36"], correct: 0 },
        { text: "4. 65% of 400 + 45% of 200 = ?", options: ["350", "340", "360", "330", "320"], correct: 0 },
        { text: "5. (15 * 19) - (14 * 14) = ?", options: ["89", "95", "91", "85", "101"], correct: 0 },
        { text: "6. 720 ÷ 16 * 4 + 120 = ?", options: ["300", "280", "320", "260", "250"], correct: 0 },
        { text: "7. 3/11 of 1331 - 2/7 of 343 = ?", options: ["265", "275", "255", "285", "245"], correct: 0 },
        { text: "8. 22 * 15 - 18 * 12 = ?", options: ["114", "124", "104", "134", "94"], correct: 0 },
        { text: "9. √? + 25 = 15% of 600", options: ["4225", "3600", "2500", "4900", "1600"], correct: 0 },
        { text: "10. 12.5% of 400 + 6.25% of 1600 = ?", options: ["150", "140", "160", "130", "120"], correct: 0 },
        { text: "11. 14 * 5 + 12 * 7 = ?² + 54", options: ["10", "12", "8", "9", "11"], correct: 0 },
        { text: "12. 0.75 * 80 + 0.6 * 50 = ?", options: ["90", "80", "100", "70", "85"], correct: 0 },

        // --- NUMBER SERIES ---
        { text: "13. 50, 51, 47, 56, 40, ?", options: ["65", "60", "70", "75", "55"], correct: 0 }, // +1, -4, +9, -16...
        { text: "14. 4, 12, 36, 108, ?", options: ["324", "216", "432", "300", "350"], correct: 0 }, // *3
        { text: "15. 1, 2, 6, 24, 120, ?", options: ["720", "600", "840", "900", "1000"], correct: 0 }, // Factorial
        { text: "16. 10, 21, 43, 87, ?", options: ["175", "174", "176", "180", "185"], correct: 0 }, // *2+1
        { text: "17. 100, 50, 50, 75, 150, ?", options: ["375", "300", "450", "400", "350"], correct: 0 }, // *0.5, *1, *1.5...

        // --- QUADRATIC ---
        { text: "18. I. x² - 15x + 56 = 0\nII. y² - 17y + 72 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 1 },
        { text: "19. I. x² + 7x + 12 = 0\nII. y² + 8y + 15 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "20. I. x² = 81\nII. y² + 18y + 81 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },

        // --- ARITHMETIC ---
        { text: "21. A covers 1/3 of journey at 20km/h and rest at 40km/h. Average speed?", options: ["30 km/h", "32 km/h", "28 km/h", "35 km/h", "25 km/h"], correct: 0 },
        { text: "22. Sum of CI and SI on a sum for 2 years at 10% is 420. Find the sum.", options: ["2000", "4000", "3000", "2500", "5000"], correct: 0 },
        { text: "23. A and B enter a partnership. A invests 2000 for 10 months, B invests X for 5 months. If profit ratio is 4:3, find X.", options: ["3000", "2500", "4000", "3500", "2000"], correct: 0 },
        { text: "24. In a class of 60, 40% passed in Math, 50% in English, 10% in both. How many failed in both?", options: ["12", "15", "10", "18", "20"], correct: 0 },
        { text: "25. A train of 150m crosses a man running at 2km/h in opposite direction in 10s. Speed of train?", options: ["52 km/h", "54 km/h", "50 km/h", "48 km/h", "56 km/h"], correct: 0 },
        { text: "26. Radius of circle is equal to side of square. If area of square is 196, find area of circle.", options: ["616", "154", "308", "462", "600"], correct: 0 },
        { text: "27. Selling an item for 720 leads to 10% loss. SP for 20% profit?", options: ["960", "900", "840", "1000", "1080"], correct: 0 },
        { text: "28. Pipe A fills in 12h, Pipe B in 15h. A opens at 8 AM, B at 9 AM. When is tank full?", options: ["2:00 PM", "1:00 PM", "2:40 PM", "3:00 PM", "1:40 PM"], correct: 2 },
        { text: "29. If 3 men or 4 women can do a work in 43 days, 7 men and 5 women do it in?", options: ["12 days", "15 days", "10 days", "14 days", "18 days"], correct: 0 },
        { text: "30. A box has 5 white, 4 red, 3 blue balls. Prob. that 2 balls drawn are both red?", options: ["1/11", "2/11", "1/22", "3/22", "4/11"], correct: 0 },
        { text: "31. Average of 5 consecutive even numbers is 24. Find the product of smallest and largest.", options: ["560", "480", "520", "600", "640"], correct: 0 },
        { text: "32. Volume of cylinder is 1540 cubic cm. Height is 10cm. Find Radius.", options: ["7 cm", "14 cm", "10 cm", "5 cm", "3.5 cm"], correct: 0 },
        { text: "33. P, Q, R ratio of ages 3:4:5. Sum is 72. Age of Q?", options: ["24", "18", "30", "20", "28"], correct: 0 },
        { text: "34. Upstream: 10km/h, Downstream: 16km/h. Speed of stream?", options: ["3 km/h", "2 km/h", "4 km/h", "1 km/h", "5 km/h"], correct: 0 },
        { text: "35. If x is 20% more than y, then y is what % less than x?", options: ["16.66%", "20%", "25%", "10%", "15%"], correct: 0 }
    ],
    "8": [
        { text: "1. 15² + 12 * 14 - 150 = ?", options: ["243", "253", "233", "263", "273"], correct: 0 },
        { text: "2. 40% of 250 + 50% of 440 = √?", options: ["102400", "100000", "104200", "110000", "90000"], correct: 0 },
        { text: "3. 3/8 of 4/5 of 1200 = ?", options: ["360", "300", "400", "320", "350"], correct: 0 },
        { text: "4. (18 * 11) + (14 * 12) = ?", options: ["366", "356", "376", "386", "346"], correct: 0 },
        { text: "5. 1440 ÷ 12 + 15 * 8 = ?", options: ["240", "220", "260", "200", "250"], correct: 0 },
        { text: "6. √(961) + √(1024) - √441 = ?", options: ["42", "40", "44", "46", "38"], correct: 0 },
        { text: "7. 125% of 160 + 20% of 450 = ?", options: ["290", "280", "300", "310", "270"], correct: 0 },
        { text: "8. 16 * 0.5 + 32 * 0.25 = ?", options: ["16", "12", "14", "18", "20"], correct: 0 },
        { text: "9. 3/7 of 490 + 2/9 of 810 = ?", options: ["390", "380", "400", "410", "370"], correct: 0 },
        { text: "10. 15 * 15 - 12 * 12 = ? * 9", options: ["9", "8", "7", "10", "6"], correct: 0 },
        { text: "11. 2/3 of 4/5 of ? = 160", options: ["300", "400", "250", "200", "350"], correct: 0 },
        { text: "12. √? + 15 = 40% of 250", options: ["7225", "5625", "6400", "8100", "4900"], correct: 0 },

        // --- NUMBER SERIES ---
        { text: "13. 2, 5, 11, 23, 47, ?", options: ["95", "96", "97", "98", "94"], correct: 0 },
        { text: "14. 1, 2, 5, 10, 17, ?", options: ["26", "25", "27", "28", "30"], correct: 0 }, // n²+1
        { text: "15. 200, 190, 170, 140, ?", options: ["100", "110", "90", "120", "105"], correct: 0 },
        { text: "16. 3, 4, 12, 45, ?", options: ["196", "180", "190", "175", "200"], correct: 0 }, // *1+1, *2+4, *3+9...
        { text: "17. 12, 12, 18, 36, 90, ?", options: ["270", "250", "300", "180", "225"], correct: 0 }, // *1, *1.5, *2, *2.5, *3

        // --- QUADRATIC ---
        { text: "18. I. x² - 17x + 72 = 0\nII. y² - 19y + 90 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 1 },
        { text: "19. I. x² + 14x + 48 = 0\nII. y² + 16y + 63 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 49\nII. y² - 14y + 49 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. A sum of 5000 amounts to 6050 in 2 years at CI. Rate?", options: ["10%", "5%", "8%", "12%", "15%"], correct: 0 },
        { text: "22. Two pipes can fill a tank in 20 and 30 mins. A third pipe empties it in 15 mins. If all open, tank is full in?", options: ["60 mins", "Never", "30 mins", "45 mins", "120 mins"], correct: 1 },
        { text: "23. A, B, C share profit in 2:3:5. If C's share is 1200 more than A's, find total profit.", options: ["4000", "3000", "5000", "2000", "6000"], correct: 0 },
        { text: "24. A shopkeeper gives two successive discounts of 10% and 20%. Net discount?", options: ["28%", "30%", "25%", "32%", "18%"], correct: 0 },
        { text: "25. A 200m train crosses a 150m bridge in 14s. Time to cross a pole?", options: ["8s", "10s", "12s", "7s", "6s"], correct: 0 },
        { text: "26. Ratio of area of two squares is 9:16. Ratio of perimeters?", options: ["3:4", "9:16", "√3:2", "3:8", "1:1"], correct: 0 },
        { text: "27. In a mixture of 80L, Milk:Water is 7:3. How much milk added to make it 4:1?", options: ["20L", "10L", "15L", "25L", "30L"], correct: 0 },
        { text: "28. Average of 20 numbers is 15. If 5 numbers are removed, each being 12, new average?", options: ["16", "14", "15.5", "16.5", "17"], correct: 0 },
        { text: "29. If the probability of an event happening is 0.35, prob. of it NOT happening?", options: ["0.65", "0.55", "0.45", "0.75", "0.35"], correct: 0 },
        { text: "30. A boat covers 18km in 2h upstream. Speed of stream is 3km/h. Speed downstream?", options: ["15 km/h", "12 km/h", "21 km/h", "18 km/h", "9 km/h"], correct: 2 },
        { text: "31. Sum of digits of a 2-digit number is 9. If 27 added, digits reverse. Number?", options: ["36", "63", "45", "54", "27"], correct: 0 },
        { text: "32. Radius of a cylinder and a sphere are same (7cm). Ratio of their volumes if Cylinder height is 14cm?", options: ["3:2", "2:3", "1:1", "4:3", "3:4"], correct: 0 },
        { text: "33. If 1/x + 1/y = 1/4 and x = 6, find y.", options: ["12", "10", "8", "6", "14"], correct: 0 },
        { text: "34. P starts a business with 4000. After 4 months Q joins with 6000. Profit ratio at year end?", options: ["2:3", "1:1", "3:2", "4:3", "3:4"], correct: 1 },
        { text: "35. A square is inscribed in a circle of radius 7cm. Area of square?", options: ["98", "49", "196", "144", "100"], correct: 0 }
    ],
    "9": [
        { text: "1. 14.5% of 600 + 12.5% of 800 = ?", options: ["187", "197", "177", "207", "167"], correct: 0 },
        { text: "2. 18 * 12 + 15 * 14 = ?", options: ["426", "416", "436", "406", "446"], correct: 0 },
        { text: "3. √(1764) + √(2025) = ? + 15", options: ["72", "70", "74", "76", "68"], correct: 0 },
        { text: "4. (450 ÷ 18) * 5 + 125 = ?", options: ["250", "225", "275", "200", "300"], correct: 0 },
        { text: "5. 3/7 of 4/9 of 1260 = ?", options: ["240", "220", "260", "200", "280"], correct: 0 },
        { text: "6. 22² - 18² + 15² = ?", options: ["385", "375", "395", "365", "405"], correct: 0 },
        { text: "7. 150% of 400 - 80% of 250 = ?", options: ["400", "350", "450", "300", "500"], correct: 0 },
        { text: "8. 14 * 1.5 + 26 * 0.5 = ?", options: ["34", "32", "36", "30", "38"], correct: 0 },
        { text: "9. √? + 12 * 5 = 110", options: ["2500", "3600", "1600", "4900", "6400"], correct: 0 },
        { text: "10. 5/8 of 320 + 2/3 of 270 = ?", options: ["380", "360", "400", "420", "340"], correct: 0 },
        { text: "11. 12 * 11 + 13 * 10 = ? + 50", options: ["212", "202", "222", "192", "232"], correct: 0 },
        { text: "12. 0.8 * 250 + 0.4 * 500 = ?", options: ["400", "350", "450", "300", "500"], correct: 0 },

        // --- NUMBER SERIES ---
        { text: "13. 4, 11, 25, 53, 109, ?", options: ["221", "219", "223", "225", "217"], correct: 0 }, // *2+3
        { text: "14. 1, 8, 9, 64, 25, ?", options: ["216", "125", "49", "81", "36"], correct: 0 }, // 1², 2³, 3², 4³...
        { text: "15. 500, 450, 405, 364.5, ?", options: ["328.05", "330", "325", "320", "335"], correct: 0 }, // *0.9
        { text: "16. 2, 3, 5, 8, 13, ?", options: ["21", "18", "20", "22", "19"], correct: 0 }, // Fibonacci
        { text: "17. 10, 10, 15, 30, 75, ?", options: ["225", "150", "180", "210", "240"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 19x + 84 = 0\nII. y² - 21y + 108 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "19. I. x² + 15x + 56 = 0\nII. y² + 17y + 72 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 121\nII. y² - 22y + 121 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. A mixture contains Spirit and Water in 3:2. Spirit is 3L more than water. Total quantity?", options: ["15L", "12L", "10L", "18L", "20L"], correct: 0 },
        { text: "22. Difference between CI and SI on 4000 for 2 years is 40. Find Rate.", options: ["10%", "5%", "8%", "12%", "15%"], correct: 0 },
        { text: "23. A can do work in 10 days, B in 15 days. They work together for 2 days. Fraction of work left?", options: ["2/3", "1/3", "1/2", "3/4", "1/4"], correct: 0 },
        { text: "24. A shopkeeper marks up by 50% and gives 20% discount. Profit %?", options: ["20%", "30%", "25%", "15%", "10%"], correct: 0 },
        { text: "25. Train A (100m) and Train B (150m) cross in 10s moving in opposite directions. Relative speed?", options: ["25 m/s", "20 m/s", "15 m/s", "30 m/s", "10 m/s"], correct: 0 },
        { text: "26. Area of square is 400. Circle is inscribed. Area of circle?", options: ["314", "154", "616", "200", "100"], correct: 0 },
        { text: "27. Average weight of 8 men increases by 2.5kg when a man of 65kg is replaced. Weight of new man?", options: ["85 kg", "75 kg", "80 kg", "70 kg", "90 kg"], correct: 0 },
        { text: "28. If 15 men can build a wall in 20 days, how many men to build it in 12 days?", options: ["25", "20", "30", "22", "24"], correct: 0 },
        { text: "29. Probability of picking a Queen or a Jack from 52 cards?", options: ["2/13", "1/13", "4/13", "1/52", "1/26"], correct: 0 },
        { text: "30. Speed of boat in still water is 12km/h, speed of stream is 4km/h. Time to go 32km downstream?", options: ["2h", "3h", "4h", "2.5h", "1.5h"], correct: 0 },
        { text: "31. Ratio of income P:Q is 3:4. Savings 500 each. Expenditure ratio 2:3. Income of P?", options: ["1500", "2000", "1200", "1800", "2500"], correct: 0 },
        { text: "32. Surface area of sphere is 616. Find its radius.", options: ["7 cm", "14 cm", "10 cm", "5 cm", "3.5 cm"], correct: 0 },
        { text: "33. If x + y = 15 and xy = 50, find x² + y².", options: ["125", "100", "150", "175", "200"], correct: 0 },
        { text: "34. P invests 5000 for 1 year, Q joined with 10000 after X months. Profit ratio is 1:1. Find X.", options: ["6", "4", "3", "8", "2"], correct: 0 },
        { text: "35. A rectangle length is 40% more than breadth. If breadth is 10, find area.", options: ["140", "120", "100", "160", "180"], correct: 0 }
    ],
    "10": [
        { text: "1. 17.5% of 800 + 22.5% of 400 = ?", options: ["230", "220", "240", "210", "250"], correct: 0 },
        { text: "2. 22 * 14 + 18 * 16 = ?", options: ["596", "606", "586", "616", "576"], correct: 0 },
        { text: "3. √(2401) + √(2916) = ? + 20", options: ["83", "85", "80", "87", "81"], correct: 0 },
        { text: "4. (540 ÷ 15) * 4 + 150 = ?", options: ["294", "300", "280", "310", "270"], correct: 0 },
        { text: "5. 4/11 of 5/8 of 1760 = ?", options: ["400", "380", "420", "360", "440"], correct: 0 },
        { text: "6. 25² - 20² + 15² = ?", options: ["450", "425", "475", "400", "500"], correct: 0 },
        { text: "7. 180% of 500 - 60% of 450 = ?", options: ["630", "600", "650", "610", "640"], correct: 0 },
        { text: "8. 16 * 1.25 + 24 * 0.75 = ?", options: ["38", "36", "40", "34", "42"], correct: 0 },
        { text: "9. √? + 15 * 6 = 150", options: ["3600", "2500", "4900", "1600", "6400"], correct: 0 },
        { text: "10. 7/9 of 450 + 3/5 of 250 = ?", options: ["500", "480", "520", "460", "540"], correct: 0 },
        { text: "11. 14 * 13 + 12 * 11 = ? + 100", options: ["214", "204", "224", "194", "234"], correct: 0 },
        { text: "12. 0.9 * 300 + 0.3 * 900 = ?", options: ["540", "500", "560", "520", "580"], correct: 0 },

        // --- NUMBER SERIES ---
        { text: "13. 1000, 200, 40, 8, ?", options: ["1.6", "1.2", "2", "0.8", "2.4"], correct: 0 }, // /5
        { text: "14. 2, 3, 7, 22, 89, ?", options: ["446", "440", "450", "430", "460"], correct: 0 }, // *1+1, *2+1, *3+1...
        { text: "15. 1, 10, 28, 55, 91, ?", options: ["136", "130", "140", "125", "145"], correct: 0 }, // Triangle numbers
        { text: "16. 120, 119, 111, 84, ?", options: ["20", "30", "40", "25", "15"], correct: 0 }, // -1³, -2³, -3³...
        { text: "17. 5, 6, 16, 57, ?", options: ["244", "230", "240", "250", "220"], correct: 0 }, // *1+1, *2+4, *3+9...

        // --- QUADRATIC ---
        { text: "18. I. x² - 21x + 110 = 0\nII. y² - 23y + 132 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },
        { text: "19. I. x² + 18x + 77 = 0\nII. y² + 20y + 91 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "20. I. x² = 169\nII. y = √169", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. A mixture of 50L has Wine and Water in 4:1. If 10L of mixture replaced by 10L Water, new ratio?", options: ["3:2", "1:1", "2:3", "4:1", "3:1"], correct: 0 },
        { text: "22. SI on a sum is 1/9 of the principal. Rate and Time are equal. Find Rate.", options: ["3.33%", "3%", "4%", "5%", "10%"], correct: 0 },
        { text: "23. A, B, C can do work in 10, 12, 15 days. They work together for 2 days. A and B leave. C finishes in?", options: ["7 days", "6 days", "8 days", "5 days", "9 days"], correct: 0 },
        { text: "24. Buy 3 Get 1 Free. Find the discount %.", options: ["25%", "33.33%", "20%", "50%", "15%"], correct: 0 },
        { text: "25. Relative speed of two trains moving in same direction is 20km/h. Fast train (200m) crosses slow (100m) in?", options: ["54s", "60s", "45s", "30s", "72s"], correct: 0 },
        { text: "26. Circumference of circle is equal to perimeter of square of side 11. Area of circle?", options: ["154", "616", "308", "44", "100"], correct: 0 },
        { text: "27. Average age of group of 10 is 30. Age of leader included, average is 32. Leader's age?", options: ["52", "42", "62", "40", "45"], correct: 0 },
        { text: "28. P can do work in 20 days, Q in 40 days. They work alternate days starting with P. Work finished in?", options: ["26.5 days", "27 days", "25.5 days", "26 days", "28 days"], correct: 0 },
        { text: "29. Probability of drawing a spade or an Ace from 52 cards?", options: ["4/13", "1/4", "1/13", "17/52", "1/2"], correct: 0 },
        { text: "30. Upstream speed is 40% of downstream speed. If downstream is 20km/h, boat speed in still water?", options: ["14 km/h", "12 km/h", "10 km/h", "16 km/h", "8 km/h"], correct: 0 },
        { text: "31. Sum of 2 numbers is 40. Difference of squares is 400. Difference of numbers?", options: ["10", "5", "15", "20", "25"], correct: 0 },
        { text: "32. Total surface area of a hemisphere of radius 7cm is?", options: ["462 sq cm", "308 sq cm", "154 sq cm", "616 sq cm", "100 sq cm"], correct: 0 },
        { text: "33. If 2x - 3y = 7 and 3x + 2y = 17, find x + y.", options: ["7", "5", "6", "8", "4"], correct: 0 },
        { text: "34. P, Q, R invest in 5:6:8. After a year, Q receives 1200 as profit. Find R's profit.", options: ["1600", "1400", "1500", "1800", "2000"], correct: 0 },
        { text: "35. Side of square is 20% more than width of rectangle. Area of rectangle is 80 (l=10). Find Area of square.", options: ["92.16", "100", "144", "81", "121"], correct: 0 }
    ],
    "11": [
        // --- TOUGH SPEED MATH ---
        { text: "1. 16.66% of 1200 + 14.28% of 700 = ?", options: ["300", "280", "320", "250", "310"], correct: 0 },
        { text: "2. (2/3 + 1/4) * 120 - √144 = ?", options: ["98", "102", "94", "110", "100"], correct: 0 },
        { text: "3. √(2.25) * 40 + √(6.25) * 16 = ?", options: ["100", "110", "90", "120", "105"], correct: 0 },
        { text: "4. 18² + 19² - 20² = ?", options: ["285", "290", "275", "281", "305"], correct: 0 },
        { text: "5. (45 * 1.2) + (15 * 0.8) = ? % of 220", options: ["30", "25", "40", "35", "20"], correct: 0 },
        { text: "6. 2.5 * 4.8 + 3.5 * 1.2 = ?", options: ["16.2", "15.8", "17.4", "18.2", "14.4"], correct: 0 },
        { text: "7. 840 ÷ 14 * 2.5 + 150 = ?", options: ["300", "320", "280", "350", "310"], correct: 0 },
        { text: "8. 3/8 of 4/5 of 2/3 of 1200 = ?", options: ["240", "200", "220", "250", "260"], correct: 0 },
        { text: "9. 1.2² * 100 + 0.5³ * 80 = ?", options: ["154", "160", "144", "150", "170"], correct: 0 },
        { text: "10. √(17.64) * 10 + 12² = ?", options: ["186", "192", "174", "180", "200"], correct: 0 },
        { text: "11. 55% of 400 + 45% of 600 = ?", options: ["490", "480", "500", "510", "470"], correct: 0 },
        { text: "12. 15 * 18 ÷ 6 + √? = 60", options: ["225", "144", "256", "100", "169"], correct: 0 },

        // --- TOUGH SERIES ---
        { text: "13. 4, 6, 15, 49, 201, ?", options: ["1011", "1005", "1015", "995", "1021"], correct: 0 }, // *1+2, *2+3, *3+4...
        { text: "14. 10, 12, 18, 30, 50, ?", options: ["80", "78", "82", "84", "76"], correct: 0 }, // Double diff: +2, +6, +12, +20 (+4, +6, +8, +10)
        { text: "15. 1, 8, 27, 64, 125, ?", options: ["216", "343", "512", "729", "1000"], correct: 0 },
        { text: "16. 2, 3, 8, 27, 112, ?", options: ["565", "560", "570", "555", "580"], correct: 0 }, // *1+1, *2+2, *3+3...
        { text: "17. 500, 499, 491, 464, 400, ?", options: ["275", "285", "300", "250", "315"], correct: 0 }, // -1³, -2³, -3³, -4³, -5³

        // --- QUADRATIC ---
        { text: "18. I. 2x² - 7x + 6 = 0\nII. 2y² - 9y + 10 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "19. I. x² + 1.5x - 4.5 = 0\nII. y² - 4y + 4 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 1 },
        { text: "20. I. x = √625\nII. y² = 625", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },

        // --- ARITHMETIC ---
        { text: "21. A mixture of 100L contains Milk and Water in 4:1. 20L is replaced with water. New ratio?", options: ["16:9", "3:2", "4:1", "12:13", "11:9"], correct: 0 },
        { text: "22. P and Q invest in ratio 5:6. After 4 months P adds 20% more. Ratio after 1 year?", options: ["17:18", "5:6", "11:12", "15:16", "23:24"], correct: 0 },
        { text: "23. If the ratio of sides of two cubes is 3:4, find the ratio of their volumes.", options: ["27:64", "9:16", "3:4", "81:256", "1:2"], correct: 0 },
        { text: "24. A shopkeeper marks up by 40% and gives a discount of 15%. His profit %?", options: ["19%", "25%", "20%", "22%", "18%"], correct: 0 },
        { text: "25. Average age of 15 students is 20. If teacher's age is added, average becomes 22. Teacher's age?", options: ["52", "48", "50", "45", "55"], correct: 0 },
        { text: "26. Simple Interest on a sum for 3 years at 12% is 1080. Find CI for 2 years at 10%.", options: ["630", "600", "500", "550", "700"], correct: 0 },
        { text: "27. A boat goes 48km downstream in 3h and 32km upstream in 4h. Still water speed?", options: ["12 km/h", "10 km/h", "14 km/h", "16 km/h", "8 km/h"], correct: 0 },
        { text: "28. A can do work in 12 days, B in 15 days, C in 20 days. Together they do it in?", options: ["5 days", "6 days", "4 days", "8 days", "10 days"], correct: 0 },
        { text: "29. Area of a square is 256. If a rectangle has same perimeter and length is 18, find its area.", options: ["252", "260", "240", "256", "248"], correct: 0 },
        { text: "30. A train crosses a man at 5 km/h in same direction in 10s. If train speed is 65 km/h, train length?", options: ["166.6m", "150m", "200m", "180m", "175m"], correct: 0 },
        { text: "31. Probability of picking 2 kings from a deck of 52 without replacement?", options: ["1/221", "1/169", "4/663", "1/13", "1/26"], correct: 0 },
        { text: "32. Radius of a sphere is 3cm. Find its surface area.", options: ["36π", "18π", "24π", "12π", "48π"], correct: 0 },
        { text: "33. If 2x + 3y = 29 and x + y = 12, find x - y.", options: ["2", "1", "3", "4", "5"], correct: 0 },
        { text: "34. P, Q, R start business. P invests twice as Q, Q invests thrice as R. Profit ratio?", options: ["6:3:1", "3:2:1", "1:3:6", "2:3:6", "1:2:3"], correct: 0 },
        { text: "35. A man sells an article at 20% profit. If he bought it for 10% less and sold for 30 less, profit is 20%. CP?", options: ["250", "300", "200", "400", "500"], correct: 0 }
    ],
    "12": [
        { text: "1. 37.5% of 800 - 6.25% of 1600 = ?", options: ["200", "250", "150", "300", "100"], correct: 0 },
        { text: "2. √(15.21) * 20 + √(12.96) * 10 = ?", options: ["114", "120", "110", "100", "118"], correct: 0 },
        { text: "3. (14 * 12 + 16 * 8) ÷ 6 = ?", options: ["49.33", "50", "48", "46.66", "52"], correct: 0 },
        { text: "4. 15³ ÷ 25 * 4 = ?", options: ["540", "450", "600", "500", "480"], correct: 0 },
        { text: "5. 44% of 125 + 75% of 80 = ?", options: ["115", "110", "120", "105", "100"], correct: 0 },
        { text: "6. (22 * 15) - (18 * 12) = ?² + 15", options: ["10", "9", "8", "11", "12"], correct: 0 },
        { text: "7. 1/7 of 1/8 of 1/9 of 3024 = ?", options: ["6", "4", "8", "12", "10"], correct: 0 },
        { text: "8. 24² - 23² + 12² = ?", options: ["191", "185", "197", "201", "180"], correct: 0 },
        { text: "9. 120% of 40 + 80% of 60 = ? * 4", options: ["24", "20", "22", "26", "28"], correct: 0 },
        { text: "10. 1.5 * 1.6 * 100 = ?", options: ["240", "250", "260", "230", "220"], correct: 0 },
        { text: "11. √676 + √729 - √256 = ?", options: ["37", "35", "39", "41", "33"], correct: 0 },
        { text: "12. (3/5) of (4/7) of (7/9) of 450 = ?", options: ["120", "100", "140", "110", "130"], correct: 0 },

        // --- NUMBER SERIES ---
        { text: "13. 1, 2, 6, 21, 88, ?", options: ["445", "440", "450", "435", "460"], correct: 0 }, // *1+1, *2+2, *3+3...
        { text: "14. 50, 60, 75, 95, 120, ?", options: ["150", "145", "155", "160", "165"], correct: 0 }, // +10, +15, +20...
        { text: "15. 12, 13, 22, 47, 96, ?", options: ["177", "180", "192", "166", "201"], correct: 0 }, // +1², +3², +5², +7², +9²
        { text: "16. 2, 4, 12, 48, 240, ?", options: ["1440", "1200", "1320", "1500", "1600"], correct: 0 },
        { text: "17. 9, 11, 15, 23, 39, ?", options: ["71", "65", "68", "75", "80"], correct: 0 }, // +2, +4, +8, +16, +32

        // --- QUADRATIC ---
        { text: "18. I. x² - 19x + 90 = 0\nII. y² - 17y + 72 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "19. I. x² = 144\nII. y² - 24y + 144 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },
        { text: "20. I. 3x + 2y = 18\nII. 2x + 3y = 17", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },

        // --- ARITHMETIC ---
        { text: "21. A mixture of 60L has Milk:Water in 2:1. If 15L water added, find % of milk.", options: ["53.33%", "40%", "50%", "60%", "45%"], correct: 0 },
        { text: "22. P invests 4000 for 12 months, Q joins with 6000 after X months. Profit ratio 4:3. Find X.", options: ["6", "4", "3", "2", "8"], correct: 0 },
        { text: "23. If price of sugar increases by 25%, by how much % must a house wife reduce consumption to keep expense same?", options: ["20%", "25%", "15%", "10%", "30%"], correct: 0 },
        { text: "24. A can do work in 10 days, B in 20 days. They work together for 5 days. Work left?", options: ["1/4", "1/2", "3/4", "1/3", "2/3"], correct: 0 },
        { text: "25. Average of 20 numbers is zero. At most, how many can be greater than zero?", options: ["19", "20", "1", "10", "0"], correct: 0 },
        { text: "26. Difference between CI and SI for 3 years at 10% on 1000 is?", options: ["31", "30", "32", "33", "28"], correct: 0 },
        { text: "27. A boat speed in still water is 10 km/h, stream is 2 km/h. Downstream 36km takes how long?", options: ["3h", "4h", "2.5h", "3.5h", "4.5h"], correct: 0 },
        { text: "28. Perimeter of circle is 88cm. Find its Area.", options: ["616", "154", "308", "462", "600"], correct: 0 },
        { text: "29. P's age is 3 times Q's age. After 10 years, P is twice Q. P's current age?", options: ["30", "20", "40", "10", "50"], correct: 0 },
        { text: "30. A train of length 250m passes a platform of same length in 20s. Speed in km/h?", options: ["90", "72", "80", "100", "110"], correct: 0 },
        { text: "31. Prob. of drawing a spade or a King from 52 cards?", options: ["4/13", "1/4", "1/13", "17/52", "1/2"], correct: 0 },
        { text: "32. Volume of a cylinder is 154. Height is 4cm. Find radius.", options: ["3.5", "7", "1.75", "14", "2"], correct: 0 },
        { text: "33. If x + 1/x = 5, then x² + 1/x² = ?", options: ["23", "25", "27", "21", "29"], correct: 0 },
        { text: "34. P, Q, R invest 2000, 3000, 4000. Profit ratio after a year?", options: ["2:3:4", "3:2:4", "4:3:2", "1:2:3", "1:1:1"], correct: 0 },
        { text: "35. Side of square increased by 20%. % change in perimeter?", options: ["20%", "44%", "40%", "10%", "25%"], correct: 0 }
    ],
    "13": [
        { text: "1. 14.28% of 1400 + 11.11% of 900 = ?", options: ["300", "280", "320", "250", "290"], correct: 0 },
        { text: "2. √(10.24) * 5 + √(0.64) * 20 = ?", options: ["32", "30", "34", "36", "28"], correct: 0 },
        { text: "3. 14² - √144 + 5³ = ?", options: ["309", "300", "315", "320", "305"], correct: 0 },
        { text: "4. (45 * 1.5) + (15 * 2.5) = ?", options: ["105", "100", "110", "115", "95"], correct: 0 },
        { text: "5. 80% of 250 + 250% of 80 = ?", options: ["400", "350", "450", "300", "500"], correct: 0 },
        { text: "6. (16 * 14) ÷ 8 + 120 = ?", options: ["148", "150", "144", "140", "152"], correct: 0 },
        { text: "7. √? + 25 = 20% of 450", options: ["4225", "3600", "2500", "4900", "1600"], correct: 0 },
        { text: "8. 3/11 of 121 + 4/9 of 162 = ?", options: ["105", "100", "110", "115", "95"], correct: 0 },
        { text: "9. 1.1² * 100 + 0.9² * 100 = ?", options: ["202", "200", "210", "190", "180"], correct: 0 },
        { text: "10. (480 ÷ 16) * 1.5 = ?", options: ["45", "40", "50", "35", "55"], correct: 0 },
        { text: "11. 15 * 11 + 17 * 9 = ? + 100", options: ["218", "210", "220", "200", "230"], correct: 0 },
        { text: "12. 60% of 200 + ? % of 400 = 200", options: ["20", "25", "30", "15", "10"], correct: 0 },

        // --- NUMBER SERIES ---
        { text: "13. 5, 6, 14, 45, 184, ?", options: ["925", "920", "930", "915", "940"], correct: 0 }, // *1+1, *2+2...
        { text: "14. 1, 3, 7, 13, 21, ?", options: ["31", "30", "32", "29", "33"], correct: 0 }, // +2, +4, +6, +8, +10
        { text: "15. 10, 11, 15, 24, 40, ?", options: ["65", "60", "70", "75", "80"], correct: 0 }, // +1², +2², +3²...
        { text: "16. 2, 10, 30, 68, 130, ?", options: ["222", "210", "230", "240", "250"], correct: 0 }, // n³+n
        { text: "17. 100, 99, 95, 86, 70, ?", options: ["45", "40", "50", "35", "55"], correct: 0 }, // -1², -2², -3²...

        // --- QUADRATIC ---
        { text: "18. I. x² - 25x + 156 = 0\nII. y² - 23x + 132 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "19. I. x² + 19x + 90 = 0\nII. y² + 21y + 110 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 121\nII. y² - 22y + 121 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. A mixture has Milk:Water in 5:3. If 8L of mixture is replaced by Milk, ratio becomes 11:5. Initial quantity?", options: ["64L", "40L", "80L", "32L", "48L"], correct: 0 },
        { text: "22. P invests 5000 for 12 months. Q joins with 8000. If profit is shared equally, how long was Q's money invested?", options: ["7.5 months", "6 months", "8 months", "9 months", "10 months"], correct: 0 },
        { text: "23. If the radius of a circle is doubled, its area increases by?", options: ["300%", "400%", "100%", "200%", "50%"], correct: 0 },
        { text: "24. Net discount of three successive discounts of 10% each?", options: ["27.1%", "30%", "25.5%", "28.5%", "29.2%"], correct: 0 },
        { text: "25. Average age of 10 persons increased by 3 when person of 35 is replaced. New person?", options: ["65", "55", "75", "45", "50"], correct: 0 },
        { text: "26. CI for 2 years at 10% is 420. Find SI for same period and rate.", options: ["400", "380", "410", "420", "350"], correct: 0 },
        { text: "27. Speed of boat in still water is 15. It takes same time to go 20km downstream as 10km upstream. Stream speed?", options: ["5 km/h", "3 km/h", "4 km/h", "2 km/h", "6 km/h"], correct: 0 },
        { text: "28. 10 men can do a work in 15 days. After 5 days, 5 more men join. Work finished in?", options: ["6.66 more days", "10 more days", "5 more days", "8 more days", "7 more days"], correct: 0 },
        { text: "29. Perimeter of a rectangle is 60. Length:Breadth is 3:2. Find Area.", options: ["216", "200", "180", "240", "150"], correct: 0 },
        { text: "30. A train passes a 100m bridge in 12s and a pole in 8s. Train length?", options: ["200m", "150m", "100m", "250m", "180m"], correct: 0 },
        { text: "31. Prob. of picking 1 Red and 1 Blue ball from bag of 5R and 5B balls?", options: ["5/9", "1/2", "5/18", "4/9", "1/4"], correct: 0 },
        { text: "32. CSA of a cylinder is 440. Radius is 7. Find height.", options: ["10", "5", "15", "20", "14"], correct: 0 },
        { text: "33. If x² + y² = 100 and x = 6, find y.", options: ["8", "10", "6", "4", "12"], correct: 0 },
        { text: "34. P, Q, R ratio of investments is 1/2 : 1/3 : 1/4. Total profit is 1300. P's share?", options: ["600", "400", "300", "500", "700"], correct: 0 },
        { text: "35. Side of square is 10. Circle is drawn with diagonal as diameter. Area of circle?", options: ["50π", "100π", "25π", "75π", "150π"], correct: 0 }
    ],
    "14": [
        { text: "1. 22.22% of 900 + 33.33% of 600 = ?", options: ["400", "350", "450", "300", "500"], correct: 0 },
        { text: "2. 1.8 * 20 + 1.2 * 30 = ?²", options: ["6", "8", "9", "10", "12"], correct: 1 },
        { text: "3. √(31.36) * 10 - √121 = ?", options: ["45", "40", "50", "35", "55"], correct: 0 },
        { text: "4. (150% of 40) ÷ 0.5 = ?", options: ["120", "100", "150", "80", "60"], correct: 0 },
        { text: "5. 14 * 16 - 12 * 18 = ?", options: ["8", "10", "12", "6", "14"], correct: 0 },
        { text: "6. (2/3)³ * 270 = ?", options: ["80", "60", "90", "100", "120"], correct: 0 },
        { text: "7. √? + 15² = 300", options: ["5625", "2500", "3600", "6400", "4900"], correct: 0 },
        { text: "8. 45% of 600 - 35% of 400 = ?", options: ["130", "120", "140", "150", "110"], correct: 0 },
        { text: "9. (1.5 * 12 * 10) ÷ 4 = ?", options: ["45", "40", "50", "35", "55"], correct: 0 },
        { text: "10. 18 * 11 + 19 * 9 = ?", options: ["369", "350", "370", "380", "360"], correct: 0 },
        { text: "11. 2/7 of 1/3 of ? = 20", options: ["210", "150", "300", "180", "240"], correct: 0 },
        { text: "12. √529 + √576 - √625 = ?", options: ["22", "20", "24", "26", "18"], correct: 0 },

        // --- NUMBER SERIES ---
        { text: "13. 100, 110, 130, 160, 200, ?", options: ["250", "240", "260", "270", "230"], correct: 0 },
        { text: "14. 2, 6, 12, 20, 30, ?", options: ["42", "40", "44", "46", "48"], correct: 0 },
        { text: "15. 1, 4, 27, 16, 125, ?", options: ["36", "49", "64", "81", "100"], correct: 0 }, // 1³, 2², 3³, 4²...
        { text: "16. 7, 8, 11, 16, 23, ?", options: ["32", "30", "34", "36", "28"], correct: 0 }, // +1, +3, +5, +7, +9
        { text: "17. 10, 15, 30, 75, 225, ?", options: ["787.5", "750", "800", "850", "700"], correct: 0 }, // *1.5, *2, *2.5, *3, *3.5

        // --- QUADRATIC ---
        { text: "18. I. x² - 27x + 182 = 0\nII. y² - 25x + 156 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "19. I. x² + 21x + 110 = 0\nII. y² + 23y + 132 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },
        { text: "20. I. x² = 169\nII. y = √169", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. A mixture contains Spirit:Water is 4:1. If 10L water added, ratio is 2:1. Initial Spirit?", options: ["20L", "15L", "30L", "10L", "25L"], correct: 0 },
        { text: "22. Sum of ages of A, B, C is 60. Ratio 1:2:3. Age of B after 5 years?", options: ["25", "20", "30", "15", "35"], correct: 0 },
        { text: "23. If the perimeter of a semi-circle is 36, find its radius.", options: ["7", "14", "3.5", "21", "10"], correct: 0 },
        { text: "24. CP of 20 items is SP of 16 items. Profit %?", options: ["25%", "20%", "30%", "15%", "10%"], correct: 0 },
        { text: "25. Average of first 10 even numbers?", options: ["11", "10", "12", "9", "20"], correct: 0 },
        { text: "26. CI for 2 years at 5% on 4000 is?", options: ["410", "400", "420", "450", "380"], correct: 0 },
        { text: "27. Upstream speed 8, Downstream 14. Speed of stream?", options: ["3", "2", "4", "5", "6"], correct: 0 },
        { text: "28. A and B can do work in 12 days. A alone in 20. B alone in?", options: ["30", "25", "40", "15", "20"], correct: 0 },
        { text: "29. Perimeter of square is 80. Circle inscribed. Area of circle?", options: ["314", "154", "616", "100", "400"], correct: 0 },
        { text: "30. A train passes a 200m bridge in 15s. If train speed is 72 km/h, length?", options: ["100m", "150m", "200m", "50m", "250m"], correct: 0 },
        { text: "31. Prob. of drawing a Red King or a Black Queen from 52 cards?", options: ["1/13", "1/26", "2/13", "1/52", "1/4"], correct: 0 },
        { text: "32. Radius of a cylinder is 14. Height 10. Find Volume.", options: ["6160", "3080", "1540", "4400", "7000"], correct: 0 },
        { text: "33. If x + y = 10 and x - y = 4, find x² - y².", options: ["40", "20", "60", "100", "80"], correct: 0 },
        { text: "34. P, Q invest in 3:4. Q, R invest in 2:3. Total profit 1300. P's share?", options: ["300", "400", "600", "500", "200"], correct: 0 },
        { text: "35. If the side of a square is increased by 10%, area increases by?", options: ["21%", "10%", "20%", "25%", "15%"], correct: 0 }
    ],
    "15": [
        { text: "1. 18.75% of 1600 + 6.25% of 3200 = ?", options: ["500", "450", "400", "550", "600"], correct: 0 },
        { text: "2. 1.25 * 80 + 2.25 * 40 = ?", options: ["190", "180", "200", "210", "170"], correct: 0 },
        { text: "3. √(24.01) * 10 + √(29.16) * 10 = ?", options: ["103", "100", "110", "105", "95"], correct: 0 },
        { text: "4. (250% of 60) ÷ 0.75 = ?", options: ["200", "150", "250", "180", "120"], correct: 0 },
        { text: "5. 22 * 18 - 21 * 17 = ?", options: ["39", "35", "41", "37", "43"], correct: 0 },
        { text: "6. (3/4)² * 160 = ?", options: ["90", "80", "100", "120", "70"], correct: 0 },
        { text: "7. √? + 18² = 400", options: ["5776", "3600", "2500", "4900", "6400"], correct: 0 },
        { text: "8. 55% of 800 - 45% of 600 = ?", options: ["170", "160", "180", "150", "190"], correct: 0 },
        { text: "9. (2.5 * 16 * 10) ÷ 5 = ?", options: ["80", "60", "100", "120", "70"], correct: 0 },
        { text: "10. 24 * 11 + 25 * 9 = ?", options: ["489", "480", "500", "470", "490"], correct: 0 },
        { text: "11. 3/8 of 2/3 of ? = 40", options: ["160", "150", "200", "180", "240"], correct: 0 },
        { text: "12. √729 + √841 - √961 = ?", options: ["25", "20", "30", "35", "15"], correct: 0 },

        // --- NUMBER SERIES ---
        { text: "13. 2, 6, 20, 70, ?", options: ["252", "210", "240", "230", "260"], correct: 0 }, // 1*2, 2*3, 4*5, 7*10 (diff of multiplier increases)
        { text: "14. 50, 49, 45, 36, 20, ?", options: ["-5", "0", "5", "10", "15"], correct: 0 }, // -1², -2², -3², -4², -5²
        { text: "15. 1, 1, 2, 6, 24, ?", options: ["120", "100", "144", "150", "240"], correct: 0 }, // Factorial
        { text: "16. 10, 12, 16, 24, 40, ?", options: ["72", "64", "80", "56", "70"], correct: 0 }, // +2, +4, +8, +16, +32
        { text: "17. 3, 4, 9, 28, 113, ?", options: ["566", "560", "570", "550", "580"], correct: 0 }, // *1+1, *2+1, *3+1...

        // --- QUADRATIC ---
        { text: "18. I. x² - 29x + 210 = 0\nII. y² - 27x + 182 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "19. I. x² + 25x + 156 = 0\nII. y² + 27y + 182 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },
        { text: "20. I. x² = 196\nII. y = √196", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. Mixture of 80L has Milk:Water in 3:1. 20L is replaced with Milk. Final ratio?", options: ["7:1", "4:1", "3:2", "5:3", "6:1"], correct: 0 },
        { text: "22. P's age is 1/4th of father's. After 5 years, he is 1/3rd. Father's age now?", options: ["40", "30", "50", "60", "35"], correct: 0 },
        { text: "23. If the volume of a sphere is 36π, find its radius.", options: ["3", "6", "9", "4", "5"], correct: 0 },
        { text: "24. A shopkeeper allows 20% discount and still makes 10% profit. If CP is 800, find MRP.", options: ["1100", "1000", "900", "1200", "950"], correct: 0 },
        { text: "25. Average of 11 numbers is 50. If average of first 6 is 49 and last 6 is 52, find 6th number.", options: ["56", "50", "52", "48", "60"], correct: 0 },
        { text: "26. Difference between CI and SI on 8000 for 2 years at 5% is?", options: ["20", "10", "15", "25", "30"], correct: 0 },
        { text: "27. Boat speed in still water 12, stream 3. Time for 45km downstream?", options: ["3h", "4h", "2.5h", "5h", "3.5h"], correct: 0 },
        { text: "28. A can do work in 10 days, B in 12, C in 15. A leaves after 2 days. B and C finish in?", options: ["3.11 days", "4 days", "5 days", "3 days", "6 days"], correct: 0 },
        { text: "29. Perimeter of circle and square are same (44cm). Find difference in Area.", options: ["32.5", "30", "35", "28", "40"], correct: 0 },
        { text: "30. A train of 200m crosses a platform of 300m in 25s. Speed in km/h?", options: ["72", "90", "80", "100", "60"], correct: 0 },
        { text: "31. Prob. of drawing 2 black balls from bag of 6B and 4R balls?", options: ["1/3", "1/2", "3/5", "2/5", "1/5"], correct: 0 },
        { text: "32. Radius of cylinder is 7, CSA is 440. Volume?", options: ["1540", "1320", "1760", "1400", "1600"], correct: 0 },
        { text: "33. If x + y = 20 and xy = 91, find x - y.", options: ["6", "4", "2", "8", "10"], correct: 0 },
        { text: "34. P invests 5000 for 12 months, Q joins with 10000 for 8 months. Profit ratio?", options: ["3:4", "1:1", "1:2", "4:3", "2:3"], correct: 0 },
        { text: "35. Side of square increased by 50%. % change in area?", options: ["125%", "100%", "150%", "50%", "75%"], correct: 0 }
    ],
    "16": [
        // --- SPEED MATH: SIMPLIFICATION ---
        { text: "1. 14.28% of 4900 + 12.5% of 6400 = ?", options: ["1500", "1450", "1550", "1600", "1400"], correct: 0 },
        { text: "2. (2.5 * 12) + (1.5 * 18) = ?² + 21", options: ["6", "5", "7", "4", "8"], correct: 0 },
        { text: "3. √(12.25) * 20 + √(0.49) * 100 = ?", options: ["140", "130", "150", "120", "160"], correct: 0 },
        { text: "4. (18 * 15) - (12 * 11) = ?", options: ["138", "140", "132", "142", "136"], correct: 0 },
        { text: "5. 450% of 20 + 20% of 450 = ?", options: ["180", "160", "200", "150", "190"], correct: 0 },
        { text: "6. (4/5) of (3/4) of (5/6) of 1200 = ?", options: ["600", "500", "400", "700", "800"], correct: 0 },
        { text: "7. √? + 14² = 15² + 11", options: ["1600", "2500", "1225", "900", "2025"], correct: 0 },
        { text: "8. 1.25 * 64 + 0.75 * 120 = ?", options: ["170", "160", "180", "150", "190"], correct: 0 },
        { text: "9. 15 * 14 ÷ 7 + 120 = ?", options: ["150", "140", "160", "130", "170"], correct: 0 },
        { text: "10. 1.1³ * 1000 = ?", options: ["1331", "1221", "1441", "1111", "1330"], correct: 0 },
        { text: "11. 2/3 + 3/4 + 5/6 = ?", options: ["2.25", "2.15", "2.35", "2.45", "2.05"], correct: 0 },
        { text: "12. √(15² + 20²) = ?", options: ["25", "30", "35", "20", "40"], correct: 0 },

        // --- WRONG NUMBER SERIES (Find the odd one) ---
        { text: "13. 2, 4, 12, 48, 240, 1440, 10080 (Logic: *2, *3, *4...)", options: ["None", "4", "12", "1440", "48"], correct: 0 },
        { text: "14. 10, 15, 22, 31, 42, 55, 72 (Logic: +5, +7, +9, +11...)", options: ["72", "55", "42", "31", "22"], correct: 0 }, 
        { text: "15. 1, 8, 27, 64, 125, 218, 343 (Logic: Cubes)", options: ["218", "125", "64", "27", "8"], correct: 0 },
        { text: "16. 5, 11, 23, 47, 95, 190 (Logic: *2+1)", options: ["190", "95", "47", "23", "11"], correct: 0 },
        { text: "17. 100, 90, 70, 40, 0, -60 (Logic: -10, -20, -30...)", options: ["-60", "0", "40", "70", "90"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 12x + 35 = 0\nII. y² - 15y + 56 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 1 },
        { text: "19. I. x² + 5x + 6 = 0\nII. y² + 7y + 12 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },
        { text: "20. I. x² = 256\nII. y = √256", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. A mixture of 40L has Milk/Water 3:1. 10L is removed and replaced by Water. Final Milk %?", options: ["56.25%", "60%", "50%", "45%", "62.5%"], correct: 0 },
        { text: "22. P and Q invest in 4:5. After 6 months Q leaves. Profit at year end is 3900. P's share?", options: ["2400", "1500", "2000", "1800", "2100"], correct: 0 },
        { text: "23. If the ratio of volumes of two spheres is 8:27, find ratio of surface areas.", options: ["4:9", "2:3", "16:81", "1:2", "4:5"], correct: 0 },
        { text: "24. Selling Price of 12 items = Cost Price of 15 items. Gain %?", options: ["25%", "20%", "30%", "15%", "10%"], correct: 0 },
        { text: "25. Average of 7 numbers is 30. If the average of first 3 is 25 and last 3 is 35, find 4th number.", options: ["30", "20", "40", "25", "35"], correct: 0 },
        { text: "26. Compound Interest on 10,000 for 3 years at 10%?", options: ["3310", "3000", "3100", "3210", "3500"], correct: 0 },
        { text: "27. A man rows 18km in 2h downstream and 12km in 3h upstream. Speed of stream?", options: ["2.5 km/h", "3 km/h", "2 km/h", "1.5 km/h", "1 km/h"], correct: 0 },
        { text: "28. A and B together can do work in 6 days. A alone in 10 days. B alone in?", options: ["15 days", "12 days", "14 days", "18 days", "20 days"], correct: 0 },
        { text: "29. Area of a circle is 154. Find its perimeter.", options: ["44", "88", "22", "66", "110"], correct: 0 },
        { text: "30. A train 150m long crosses a bridge 250m long in 20s. Speed in km/h?", options: ["72", "60", "80", "90", "100"], correct: 0 },
        { text: "31. Probability of getting a total of 8 with two dice?", options: ["5/36", "1/6", "1/12", "1/9", "7/36"], correct: 0 },
        { text: "32. Volume of a cone with radius 7 and height 3?", options: ["154", "462", "308", "77", "100"], correct: 0 },
        { text: "33. If 5x + 3y = 35 and 2x + 4y = 28, find x+y.", options: ["9", "8", "10", "7", "11"], correct: 0 },
        { text: "34. P, Q, R invest 5:6:4. After 6 months P adds 50% more. Profit ratio at year end?", options: ["25:24:16", "5:6:4", "15:12:8", "10:12:8", "20:24:16"], correct: 0 },
        { text: "35. If length of rectangle is doubled and breadth is halved, % change in area?", options: ["0%", "100%", "50% increase", "50% decrease", "25%"], correct: 0 }
    ],
    "17": [
        { text: "1. 33.33% of 1200 + 66.66% of 900 = ?", options: ["1000", "1100", "900", "1200", "1050"], correct: 0 },
        { text: "2. 1.2² + 1.3² + 1.4² = ?", options: ["5.09", "4.89", "5.19", "5.29", "4.99"], correct: 0 },
        { text: "3. (4.5 * 40) - (2.5 * 30) = ?", options: ["105", "100", "110", "115", "95"], correct: 0 },
        { text: "4. √(3136) + √(2025) = ? * 11", options: ["9", "10", "8", "11", "12"], correct: 1 },
        { text: "5. 16 * 1.5 * 4 = ?", options: ["96", "84", "102", "110", "88"], correct: 0 },
        { text: "6. (1440 ÷ 16) + (1690 ÷ 13) = ?", options: ["220", "210", "230", "240", "200"], correct: 0 },
        { text: "7. 1/4 + 1/8 + 1/16 = ?", options: ["0.4375", "0.375", "0.5", "0.45", "0.4125"], correct: 0 },
        { text: "8. 25% of 400 + 50% of 800 = ?", options: ["500", "400", "600", "450", "550"], correct: 0 },
        { text: "9. 15 * 11 + 13 * 9 = ? + 100", options: ["182", "172", "192", "162", "202"], correct: 0 },
        { text: "10. √? + 20 = 40% of 300", options: ["10000", "8100", "6400", "12100", "4900"], correct: 0 },
        { text: "11. 3/7 of 1/3 of 1050 = ?", options: ["150", "100", "200", "120", "180"], correct: 0 },
        { text: "12. 1.5³ + 0.5³ = ?", options: ["3.5", "3.375", "3.625", "4.0", "3.25"], correct: 0 },

        // --- MISSING NUMBER SERIES ---
        { text: "13. 7, 14, 42, 168, ?", options: ["840", "672", "1008", "504", "1176"], correct: 0 },
        { text: "14. 100, 99, 91, 64, ?", options: ["0", "10", "20", "15", "-10"], correct: 0 }, // -1³, -2³, -3³, -4³
        { text: "15. 2, 3, 5, 7, 11, ?", options: ["13", "12", "15", "17", "19"], correct: 0 }, // Primes
        { text: "16. 5, 6, 14, 45, ?", options: ["184", "180", "190", "175", "200"], correct: 0 }, // *1+1, *2+2...
        { text: "17. 1, 2, 5, 16, 65, ?", options: ["326", "320", "330", "315", "340"], correct: 0 }, // *1+1, *2+1, *3+1...

        // --- QUADRATIC ---
        { text: "18. I. x² - 18x + 77 = 0\nII. y² - 13y + 42 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "19. I. x² + 12x + 32 = 0\nII. y² + 14y + 45 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "20. I. x = √121\nII. y² = 121", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },

        // --- ARITHMETIC ---
        { text: "21. CP of item A is 200 and B is 300. Profit on A is 10% and B is 20%. Overall profit %?", options: ["16%", "15%", "14%", "18%", "12%"], correct: 0 },
        { text: "22. In a 60L mixture, Spirit:Water is 2:1. How much Water to add to make it 1:2?", options: ["60L", "40L", "20L", "80L", "100L"], correct: 0 },
        { text: "23. Diagonal of a square is 10√2. Find its area.", options: ["100", "50", "200", "150", "75"], correct: 0 },
        { text: "24. A shopkeeper gives 10% discount on MRP and still earns 20% profit. If MRP is 800, CP?", options: ["600", "640", "650", "580", "550"], correct: 0 },
        { text: "25. Average of 10 numbers is 20. If each number is multiplied by 2 and then 5 is added, new average?", options: ["45", "40", "50", "35", "55"], correct: 0 },
        { text: "26. Simple Interest on a sum for 5 years is 40% of the principal. Rate?", options: ["8%", "10%", "5%", "12%", "6%"], correct: 0 },
        { text: "27. Speed of boat 15, speed of stream 5. Total time to go 40km downstream and 40km back?", options: ["6h", "5h", "7h", "4h", "8h"], correct: 0 },
        { text: "28. A can do work in 10 days, B in 15. They work together for 4 days. Work left?", options: ["1/3", "1/2", "2/3", "1/4", "3/4"], correct: 0 },
        { text: "29. Perimeter of a rectangle is 40. Length is 12. Find Breadth.", options: ["8", "10", "6", "14", "4"], correct: 0 },
        { text: "30. A train crosses a pole in 12s and a 120m long platform in 20s. Speed in m/s?", options: ["15", "10", "20", "25", "18"], correct: 0 },
        { text: "31. Probability of drawing a King or a Spade from a deck of 52?", options: ["4/13", "1/4", "1/13", "17/52", "1/2"], correct: 0 },
        { text: "32. Radius of a sphere is 7. Find its volume.", options: ["1437.33", "1337.33", "1537.33", "1237.33", "1637.33"], correct: 0 },
        { text: "33. If x² + y² = 169 and x = 5, find y.", options: ["12", "13", "10", "14", "11"], correct: 0 },
        { text: "34. P, Q, R invest in 2:3:5. After a year, Q's profit is 600. Total profit?", options: ["2000", "1500", "1000", "2500", "3000"], correct: 0 },
        { text: "35. If radius of a circle is decreased by 10%, % change in area?", options: ["19% decrease", "21% decrease", "10% decrease", "20% decrease", "11% decrease"], correct: 0 }
    ],
    "18": [
        { text: "1. 12.5% of 800 + 37.5% of 1600 = ?", options: ["700", "600", "800", "500", "750"], correct: 0 },
        { text: "2. 1.5² * 40 + 0.5² * 80 = ?", options: ["110", "100", "120", "90", "105"], correct: 0 },
        { text: "3. (14 * 15) ÷ 2 + 105 = ?", options: ["210", "200", "220", "190", "215"], correct: 0 },
        { text: "4. √(1521) + √(1681) = ?", options: ["80", "79", "81", "78", "82"], correct: 0 },
        { text: "5. 40% of 250 + 60% of 450 = ?", options: ["370", "350", "360", "380", "340"], correct: 0 },
        { text: "6. (1.2 * 10)³ ÷ 12 = ?", options: ["144", "120", "132", "156", "108"], correct: 0 },
        { text: "7. √? + 25 = 15% of 600", options: ["4225", "3600", "2500", "4900", "1600"], correct: 0 },
        { text: "8. 3/8 of 4/9 of 720 = ?", options: ["120", "100", "140", "110", "130"], correct: 0 },
        { text: "9. 18 * 12 + 15 * 14 = ?", options: ["426", "416", "436", "406", "446"], correct: 0 },
        { text: "10. (450 ÷ 15) * 2.5 = ?", options: ["75", "60", "80", "70", "65"], correct: 0 },
        { text: "11. 1.1² + 1.2² + 0.3² = ?", options: ["2.74", "2.64", "2.84", "2.54", "2.94"], correct: 0 },
        { text: "12. 1/2 + 1/3 + 1/6 = ?", options: ["1", "0.9", "1.1", "1.2", "0.8"], correct: 0 },

        // --- WRONG NUMBER SERIES ---
        { text: "13. 2, 3, 5, 8, 12, 18, 23 (Logic: +1, +2, +3...)", options: ["18", "12", "8", "5", "3"], correct: 0 },
        { text: "14. 100, 50, 50, 75, 150, 300 (Logic: *0.5, *1, *1.5, *2, *2.5)", options: ["300", "150", "75", "50", "100"], correct: 0 },
        { text: "15. 4, 9, 16, 25, 36, 48, 64 (Squares)", options: ["48", "36", "25", "16", "9"], correct: 0 },
        { text: "16. 7, 8, 18, 57, 232, 1165 (Logic: *1+1, *2+2...)", options: ["None", "232", "57", "18", "8"], correct: 0 },
        { text: "17. 10, 20, 30, 50, 80, 120, 210 (Logic: Fibonacci-ish sum)", options: ["120", "80", "50", "30", "20"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 14x + 48 = 0\nII. y² - 16x + 63 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "19. I. x² + 15x + 56 = 0\nII. y² + 17y + 72 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 144\nII. y = √144", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. A mixture of 100L has Milk/Water in 4:1. How much Milk added to make it 9:1?", options: ["50L", "40L", "25L", "60L", "30L"], correct: 0 },
        { text: "22. P starts business with 4000. Q joins with 6000 after 4 months. Profit ratio at year end?", options: ["1:1", "2:3", "3:2", "4:3", "3:4"], correct: 0 },
        { text: "23. Radius of circle increased by 20%. Find % increase in Area.", options: ["44%", "40%", "20%", "50%", "36%"], correct: 0 },
        { text: "24. A shopkeeper allows 2 successive discounts of 20% and 10%. Net discount?", options: ["28%", "30%", "25%", "32%", "18%"], correct: 0 },
        { text: "25. Average age of 5 members of a family is 24. If the youngest is 8, find average at his birth.", options: ["20", "16", "18", "15", "12"], correct: 0 },
        { text: "26. Simple Interest on 5000 for 2 years at 10% is equal to CI on what sum for same time/rate?", options: ["4761.9", "5000", "4500", "4000", "4800"], correct: 0 },
        { text: "27. Speed of boat downstream 20, upstream 10. Speed of boat in still water?", options: ["15 km/h", "5 km/h", "10 km/h", "12.5 km/h", "17.5 km/h"], correct: 0 },
        { text: "28. A can do work in 12 days, B in 18. Together they start, A leaves 3 days before work ends. Time taken?", options: ["9 days", "8 days", "7 days", "10 days", "6 days"], correct: 0 },
        { text: "29. Perimeter of a square is 48. Find its diagonal.", options: ["12√2", "12", "14√2", "10√2", "16"], correct: 0 },
        { text: "30. A train passes a platform 200m long in 30s at 54 km/h. Length of train?", options: ["250m", "200m", "150m", "300m", "350m"], correct: 0 },
        { text: "31. Prob. of drawing 2 Red cards from a deck of 52 without replacement?", options: ["25/102", "1/4", "1/2", "26/51", "1/51"], correct: 0 },
        { text: "32. Radius of cylinder is 14. Find its CSA if height is 5.", options: ["440", "880", "220", "660", "1100"], correct: 0 },
        { text: "33. If x + y = 15 and xy = 56, find x - y.", options: ["1", "2", "3", "0", "4"], correct: 0 },
        { text: "34. P, Q invest in 3:5. After 6 months Q leaves. Profit ratio?", options: ["6:5", "3:5", "1:1", "2:3", "4:5"], correct: 0 },
        { text: "35. Side of square increased by 10%. Find % increase in area.", options: ["21%", "10%", "20%", "25%", "15%"], correct: 0 }
    ],
    "19": [
        { text: "1. 11.11% of 1800 + 22.22% of 900 = ?", options: ["400", "350", "450", "300", "500"], correct: 0 },
        { text: "2. 1.5 * 1.5 * 100 + 0.5 * 0.5 * 100 = ?", options: ["250", "225", "275", "200", "300"], correct: 0 },
        { text: "3. √(2601) + √(2704) = ? * 3", options: ["34", "35", "33", "36", "32"], correct: 0 },
        { text: "4. (18 * 11) + (14 * 12) = ?", options: ["366", "356", "376", "386", "346"], correct: 0 },
        { text: "5. 120% of 60 + 60% of 120 = ?", options: ["144", "120", "160", "132", "150"], correct: 0 },
        { text: "6. (2/5)² * 625 = ?", options: ["100", "80", "120", "150", "60"], correct: 0 },
        { text: "7. √? + 11² = 200", options: ["6241", "5625", "6400", "4900", "8100"], correct: 0 },
        { text: "8. 1/3 + 1/6 + 1/9 = ?", options: ["0.611", "0.555", "0.722", "0.666", "0.5"], correct: 0 },
        { text: "9. 14 * 1.5 * 6 = ?", options: ["126", "116", "136", "106", "146"], correct: 0 },
        { text: "10. (540 ÷ 18) * 4.5 = ?", options: ["135", "120", "150", "140", "130"], correct: 0 },
        { text: "11. √625 + √576 - √484 = ?", options: ["27", "25", "29", "23", "31"], correct: 0 },
        { text: "12. 1.25 * 80 + 0.75 * 160 = ?", options: ["220", "200", "240", "210", "230"], correct: 0 },

        // --- MISSING NUMBER SERIES ---
        { text: "13. 2, 6, 12, 20, 30, ?", options: ["42", "40", "44", "46", "48"], correct: 0 },
        { text: "14. 10, 11, 20, 45, 94, ?", options: ["175", "160", "185", "190", "200"], correct: 0 }, // +1², +3², +5², +7²
        { text: "15. 100, 50, 25, 12.5, ?", options: ["6.25", "6.5", "6", "7", "5.25"], correct: 0 },
        { text: "16. 3, 4, 12, 45, ?", options: ["196", "180", "190", "175", "200"], correct: 0 }, // *1+1, *2+4, *3+9
        { text: "17. 7, 11, 19, 31, 47, ?", options: ["67", "63", "65", "69", "71"], correct: 0 }, // +4, +8, +12, +16, +20

        // --- QUADRATIC ---
        { text: "18. I. x² - 19x + 88 = 0\nII. y² - 17y + 72 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "19. I. x² + 16x + 63 = 0\nII. y² + 18y + 80 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 225\nII. y² - 30y + 225 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. A mixture of 50L has Wine/Water 4:1. 10L is removed and 10L water added. Ratio?", options: ["3:2", "1:1", "2:3", "4:1", "5:2"], correct: 0 },
        { text: "22. P and Q invest in 3:5. Q leaves after 8 months. Profit 3500. P's share?", options: ["1500", "2000", "1800", "1200", "2500"], correct: 0 },
        { text: "23. If the perimeter of a semi-circle is 108, find its radius.", options: ["21", "14", "28", "35", "7"], correct: 0 },
        { text: "24. A shopkeeper allows 20% discount and still makes 20% profit. If MRP is 1500, CP?", options: ["1000", "1100", "1200", "900", "1050"], correct: 0 },
        { text: "25. Average age of a group of 10 is 25. If two new join (20 and 26), new average?", options: ["25", "24", "26", "24.5", "25.5"], correct: 0 },
        { text: "26. Simple Interest on a sum for 3 years at 10% is 3000. Find CI for 2 years at same rate.", options: ["2100", "2000", "2200", "1900", "2500"], correct: 0 },
        { text: "27. A boat goes 12km downstream in 48 mins. Speed of stream 2. Still water speed?", options: ["13 km/h", "11 km/h", "15 km/h", "10 km/h", "12 km/h"], correct: 0 },
        { text: "28. A can do work in 10 days, B in 12. Both work for 5 days. Work left?", options: ["1/12", "1/6", "1/4", "1/10", "1/5"], correct: 0 },
        { text: "29. Perimeter of circle is equal to perimeter of square. Ratio of Areas?", options: ["14:11", "11:14", "7:4", "4:7", "1:1"], correct: 0 },
        { text: "30. A train 120m long passes a man at 6 km/h in opposite direction in 6s. Train speed?", options: ["66 km/h", "72 km/h", "60 km/h", "78 km/h", "54 km/h"], correct: 0 },
        { text: "31. Probability of getting a sum of 10 with two dice?", options: ["1/12", "1/6", "1/36", "1/9", "5/36"], correct: 0 },
        { text: "32. Radius of sphere is 3. Find its surface area.", options: ["36π", "18π", "24π", "12π", "48π"], correct: 0 },
        { text: "33. If 2/x + 3/y = 2 and x = 2, find y.", options: ["3", "4", "2", "6", "1"], correct: 0 },
        { text: "34. P, Q invest 4000 and 5000. After 4 months P adds 1000. Profit ratio after 1 year?", options: ["14:15", "4:5", "1:1", "13:15", "12:15"], correct: 0 },
        { text: "35. If the side of a square is increased by 25%, Area increases by?", options: ["56.25%", "50%", "62.5%", "44%", "25%"], correct: 0 }
    ],
    "20": [
        { text: "1. 12.5% of 1600 + 16.66% of 1200 = ?", options: ["400", "350", "450", "300", "500"], correct: 0 },
        { text: "2. 1.1 * 1.2 * 100 = ?", options: ["132", "120", "144", "110", "130"], correct: 0 },
        { text: "3. √(3600) + √(4900) - √(2500) = ? * 4", options: ["20", "25", "15", "30", "10"], correct: 0 },
        { text: "4. (15 * 19) - (11 * 21) = ?", options: ["54", "50", "60", "45", "55"], correct: 0 },
        { text: "5. 250% of 40 + 40% of 250 = ?", options: ["200", "150", "250", "180", "220"], correct: 0 },
        { text: "6. (3/4) of (4/5) of (5/6) of 120 = ?", options: ["60", "50", "70", "40", "80"], correct: 0 },
        { text: "7. √? + 13² = 300", options: ["17161", "16900", "14400", "12100", "19600"], correct: 0 },
        { text: "8. 1.5 * 16 + 2.5 * 12 = ?", options: ["54", "50", "60", "45", "55"], correct: 0 },
        { text: "9. 3/8 of 640 + 5/9 of 720 = ?", options: ["640", "600", "650", "620", "660"], correct: 0 },
        { text: "10. (720 ÷ 12) * 1.2 = ?", options: ["72", "60", "84", "66", "78"], correct: 0 },
        { text: "11. 14² - 13² + 12² = ?", options: ["171", "160", "180", "165", "175"], correct: 0 },
        { text: "12. √(0.81) * 10 + √(0.64) * 10 = ?", options: ["17", "15", "19", "16", "18"], correct: 0 },

        // --- WRONG NUMBER SERIES ---
        { text: "13. 4, 10, 22, 46, 96, 190 (Logic: *2+2)", options: ["96", "46", "22", "10", "190"], correct: 0 },
        { text: "14. 1, 3, 9, 31, 129, 651 (Logic: *1+2, *2+3, *3+4...)", options: ["None", "31", "9", "3", "651"], correct: 0 },
        { text: "15. 120, 114, 106, 96, 84, 70 (Logic: -6, -8, -10, -12, -14)", options: ["None", "70", "84", "96", "106"], correct: 0 },
        { text: "16. 2, 5, 10, 17, 26, 37, 51 (Logic: Squares+1)", options: ["51", "37", "26", "17", "10"], correct: 0 },
        { text: "17. 10, 20, 60, 300, 2100, 18900 (Logic: *2, *3, *5, *7, *9)", options: ["18900", "2100", "300", "60", "20"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 25x + 154 = 0\nII. y² - 21y + 110 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "19. I. x² + 20x + 96 = 0\nII. y² + 22y + 120 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },
        { text: "20. I. x² = 196\nII. y = √196", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. Mixture of 60L Milk/Water 5:1. How much water added to make it 5:2?", options: ["10L", "5L", "15L", "20L", "12L"], correct: 0 },
        { text: "22. P invests twice as Q. Q invests for thrice the time of P. Profit ratio?", options: ["2:3", "3:2", "1:1", "6:1", "1:6"], correct: 0 },
        { text: "23. If the ratio of volumes of two cubes is 1:8, find ratio of their surface areas.", options: ["1:4", "1:2", "1:8", "1:16", "1:1"], correct: 0 },
        { text: "24. A man buys an item for 1000. He marks it 40% up and sells it at 10% discount. Profit?", options: ["260", "300", "250", "240", "350"], correct: 0 },
        { text: "25. Average of 20 numbers is 35. If 2 numbers (45 and 55) are discarded, new average?", options: ["33.33", "34", "32.5", "35", "36"], correct: 0 },
        { text: "26. Simple Interest on a sum for 3 years at 10% is 1500. CI for 2 years at 10% on same sum?", options: ["1050", "1000", "1100", "1200", "950"], correct: 0 },
        { text: "27. Speed of boat 10, speed of stream 2. Time to go 24km downstream and 24km upstream?", options: ["5h", "4h", "6h", "4.5h", "5.5h"], correct: 0 },
        { text: "28. A can do work in 15 days, B in 20. They work together for 4 days. Work left?", options: ["8/15", "7/15", "1/2", "2/3", "1/3"], correct: 0 },
        { text: "29. Perimeter of a rectangle is 60. Length:Breadth is 3:2. Find its Area.", options: ["216", "200", "180", "240", "150"], correct: 0 },
        { text: "30. A train passes a 300m long platform in 30s. If train length is 200m, speed in km/h?", options: ["60", "72", "50", "54", "66"], correct: 0 },
        { text: "31. Probability of picking a Queen or a Heart from a deck of 52?", options: ["4/13", "1/4", "1/13", "17/52", "1/2"], correct: 0 },
        { text: "32. Radius of a cylinder is 7. Find its volume if height is 10.", options: ["1540", "1320", "1760", "1400", "1600"], correct: 0 },
        { text: "33. If x + y = 20 and x - y = 4, find x/y.", options: ["1.5", "1.25", "1.75", "2", "2.25"], correct: 0 },
        { text: "34. P, Q invest in 4:5. After 4 months P leaves. Q's profit at year end is 1500. P's profit?", options: ["400", "300", "500", "600", "800"], correct: 0 },
        { text: "35. If side of square is increased by 20%, Area increases by?", options: ["44%", "40%", "20%", "50%", "36%"], correct: 0 }
    ],
    "21": [
        // --- TRIPLE-STEP SPEED MATH ---
        { text: "1. (25% of 800) + (15% of 600) + (20% of 500) = ?", options: ["390", "400", "380", "410", "370"], correct: 0 },
        { text: "2. √(14.44) * 10 + √(19.36) * 10 = ?", options: ["82", "80", "84", "78", "86"], correct: 0 },
        { text: "3. 1.25 * 32 + 0.75 * 40 - 10 = ?", options: ["60", "55", "65", "50", "70"], correct: 0 },
        { text: "4. (18 * 14) ÷ 7 + (15 * 12) ÷ 6 = ?", options: ["66", "60", "70", "72", "64"], correct: 0 },
        { text: "5. 45% of 1200 - 35% of 1000 = ?", options: ["190", "180", "200", "210", "170"], correct: 0 },
        { text: "6. (1.5³ + 2.5²) * 4 = ?", options: ["38.5", "40", "36", "42", "35"], correct: 0 },
        { text: "7. √? + 12.5% of 800 = 20²", options: ["90000", "81000", "100000", "110000", "75000"], correct: 1 },
        { text: "8. 3/11 of 1331 + 2/7 of 343 = ?", options: ["461", "450", "470", "480", "440"], correct: 0 },
        { text: "9. 22 * 1.5 * 4 = ? + 32", options: ["100", "90", "110", "120", "80"], correct: 0 },
        { text: "10. (840 ÷ 12) * 1.5 - 25 = ?", options: ["80", "75", "85", "90", "70"], correct: 0 },
        { text: "11. 17² - 13² + √225 = ?", options: ["135", "130", "140", "125", "145"], correct: 0 },
        { text: "12. √(0.0064) * 1000 = ?", options: ["80", "8", "0.8", "800", "0.08"], correct: 0 },

        // --- WRONG NUMBER SERIES ---
        { text: "13. 5, 10, 20, 35, 55, 80, 115 (Logic: +5, +10, +15, +20...)", options: ["115", "80", "55", "35", "20"], correct: 0 },
        { text: "14. 2, 3, 10, 39, 172, 885 (Logic: *1+1, *2+4, *3+9, *4+16...)", options: ["172", "39", "10", "3", "885"], correct: 0 },
        { text: "15. 120, 143, 168, 195, 224, 256 (Logic: n²-1)", options: ["256", "224", "195", "168", "143"], correct: 0 },
        { text: "16. 10, 26, 50, 82, 122, 170, 224 (Logic: odd² + 1)", options: ["224", "170", "122", "82", "50"], correct: 0 },
        { text: "17. 1, 2, 6, 21, 88, 445, 2670 (Logic: *1+1, *2+2, *3+3...)", options: ["2670", "445", "88", "21", "6"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 23x + 132 = 0\nII. y² - 25y + 156 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "19. I. x² + 18x + 80 = 0\nII. y² + 21y + 110 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 289\nII. y = √289", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. A mixture of 90L has Milk/Water 7:2. 18L is replaced with Water. Final ratio?", options: ["28:17", "4:1", "3:2", "14:9", "5:3"], correct: 0 },
        { text: "22. P, Q, R invest in ratio 4:5:6. After 6 months, R withdraws half. Profit share ratio?", options: ["8:10:9", "4:5:3", "4:5:6", "8:10:3", "1:1:1"], correct: 0 },
        { text: "23. If the ratio of heights of two cylinders is 1:2 and radii 2:1, ratio of volumes?", options: ["2:1", "1:1", "4:1", "1:2", "1:4"], correct: 0 },
        { text: "24. A shopkeeper marks up 50% and gives 20% discount. Profit %?", options: ["20%", "25%", "30%", "15%", "10%"], correct: 0 },
        { text: "25. Average weight of 15 items is 30kg. One item of 45kg is replaced by 60kg. New average?", options: ["31kg", "30.5kg", "32kg", "31.5kg", "33kg"], correct: 0 },
        { text: "26. Difference between CI and SI on 12000 for 2 years at 10% is?", options: ["120", "100", "140", "150", "110"], correct: 0 },
        { text: "27. A boat travels 48km downstream in 3h and 32km upstream in 4h. Speed of stream?", options: ["4 km/h", "2 km/h", "3 km/h", "5 km/h", "6 km/h"], correct: 0 },
        { text: "28. A is 50% more efficient than B. If B does work in 15 days, A does it in?", options: ["10 days", "12 days", "8 days", "7.5 days", "11 days"], correct: 0 },
        { text: "29. Perimeter of a square is 64. If a circle is inscribed, area of circle?", options: ["64π", "16π", "32π", "128π", "256π"], correct: 0 },
        { text: "30. A train of 180m crosses a man running at 10 km/h in same direction in 9s. Train speed?", options: ["82 km/h", "72 km/h", "90 km/h", "60 km/h", "100 km/h"], correct: 0 },
        { text: "31. Probability of picking 2 red cards or 2 black cards from 52 cards?", options: ["25/51", "1/2", "26/51", "1/4", "12/51"], correct: 0 },
        { text: "32. CSA of a sphere is 616. Find its radius.", options: ["7", "14", "3.5", "10.5", "21"], correct: 0 },
        { text: "33. If x + 1/x = 4, find x³ + 1/x³.", options: ["52", "64", "48", "76", "60"], correct: 0 },
        { text: "34. P and Q start with 5000 and 8000. After X months Q leaves. Profit ratio 5:4. X = ?", options: ["6", "4", "8", "9", "10"], correct: 0 },
        { text: "35. If area of a circle increases by 44%, its radius increased by?", options: ["20%", "22%", "10%", "40%", "15%"], correct: 0 }
    ],
    "22": [
        { text: "1. 37.5% of 800 + 62.5% of 1600 = ?", options: ["1300", "1200", "1400", "1100", "1500"], correct: 0 },
        { text: "2. √(10.89) * 20 + √(13.69) * 10 = ?", options: ["103", "100", "110", "105", "95"], correct: 0 },
        { text: "3. 1.5 * 1.8 * 10 + 2.5 * 1.2 * 10 = ?", options: ["57", "60", "55", "50", "65"], correct: 0 },
        { text: "4. (14 * 13) - (12 * 11) = ?² + 14", options: ["6", "5", "7", "4", "8"], correct: 0 },
        { text: "5. 85% of 400 + 15% of 600 = ?", options: ["430", "400", "450", "420", "440"], correct: 0 },
        { text: "6. (2.5 * 4)² ÷ 5 = ?", options: ["20", "25", "15", "10", "30"], correct: 0 },
        { text: "7. √? + 20% of 450 = 120", options: ["900", "1600", "400", "2500", "3600"], correct: 3 },
        { text: "8. 4/9 of 720 + 3/8 of 640 = ?", options: ["560", "500", "600", "540", "580"], correct: 0 },
        { text: "9. 1.2³ * 1000 - 1.1³ * 1000 = ?", options: ["397", "400", "380", "410", "370"], correct: 0 },
        { text: "10. (960 ÷ 16) * 2.5 = ?", options: ["150", "140", "160", "130", "170"], correct: 0 },
        { text: "11. √784 + √841 - √900 = ?", options: ["27", "25", "29", "23", "31"], correct: 0 },
        { text: "12. 1.75 * 40 + 2.25 * 80 = ?", options: ["250", "240", "260", "230", "270"], correct: 0 },

        // --- NUMBER SERIES ---
        { text: "13. 10, 15, 30, 75, 225, ?", options: ["787.5", "750", "800", "850", "700"], correct: 0 },
        { text: "14. 2, 6, 12, 20, 30, 42, ?", options: ["56", "54", "58", "60", "52"], correct: 0 },
        { text: "15. 100, 98, 94, 86, 70, ?", options: ["38", "40", "45", "50", "35"], correct: 0 }, // -2, -4, -8, -16, -32
        { text: "16. 1, 8, 9, 64, 25, 216, ?", options: ["49", "36", "100", "81", "121"], correct: 0 }, // 1², 2³, 3², 4³...
        { text: "17. 5, 6, 16, 57, 244, ?", options: ["1245", "1225", "1235", "1255", "1265"], correct: 0 }, // *1+1, *2+4, *3+9...

        // --- QUADRATIC ---
        { text: "18. I. x² - 21x + 108 = 0\nII. y² - 17y + 72 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },
        { text: "19. I. x² + 13x + 40 = 0\nII. y² + 15y + 56 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 256\nII. y² + 32y + 256 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },

        // --- ARITHMETIC ---
        { text: "21. Milk and Water in 60L mixture is 4:1. How much milk added to make it 9:1?", options: ["60L", "40L", "20L", "80L", "100L"], correct: 0 },
        { text: "22. P invests 5000 for 8 months. Q joins with 4000 for 12 months. Profit ratio?", options: ["5:6", "1:1", "4:5", "3:2", "2:3"], correct: 0 },
        { text: "23. If circumference of a circle is 132, find its area.", options: ["1386", "616", "154", "308", "462"], correct: 0 },
        { text: "24. A person sells an item at 10% loss. If he sold it for 150 more, he would gain 5%. CP?", options: ["1000", "1200", "800", "1500", "2000"], correct: 0 },
        { text: "25. Average age of 10 students is 15. If 2 students (18 and 22) leave, new average?", options: ["13.75", "14", "14.25", "13.5", "14.5"], correct: 0 },
        { text: "26. CI for 2 years at 10% is 420. Find Principal.", options: ["2000", "1500", "2500", "1800", "3000"], correct: 0 },
        { text: "27. Upstream speed 10, Downstream 22. Still water speed?", options: ["16", "12", "18", "14", "20"], correct: 0 },
        { text: "28. A does work in 10 days, B in 20. B works for 5 days and leaves. A finishes in?", options: ["7.5 days", "8 days", "5 days", "6 days", "4 days"], correct: 0 },
        { text: "29. Area of rectangle is 120. Length is 12. Find perimeter.", options: ["44", "40", "48", "36", "52"], correct: 0 },
        { text: "30. A train crosses a pole in 8s. Train length 160m. Speed in km/h?", options: ["72", "60", "80", "90", "100"], correct: 0 },
        { text: "31. Probability of picking a Red card or an Ace?", options: ["7/13", "1/2", "1/4", "15/52", "1/13"], correct: 0 },
        { text: "32. Volume of cylinder 1540. Radius 7. Height?", options: ["10", "5", "15", "20", "14"], correct: 0 },
        { text: "33. If 3x + 4y = 25 and x + y = 7, find x-y.", options: ["1", "2", "3", "4", "5"], correct: 0 },
        { text: "34. P, Q, R invest 2:3:4. After 6 months Q leaves. Profit ratio at year end?", options: ["4:3:8", "2:3:4", "4:6:8", "2:1.5:4", "1:1:1"], correct: 0 },
        { text: "35. If the side of a square is increased by 30%, area increases by?", options: ["69%", "60%", "70%", "50%", "30%"], correct: 0 }
    ],
    "23": [
        { text: "1. 14.28% of 2800 + 11.11% of 1800 = ?", options: ["600", "580", "620", "550", "650"], correct: 0 },
        { text: "2. 1.2 * 1.5 * 2.0 * 10 = ?", options: ["36", "30", "40", "32", "34"], correct: 0 },
        { text: "3. √(51.84) + √(60.84) = ?", options: ["15", "14.5", "15.5", "16", "14"], correct: 0 },
        { text: "4. (18 * 12) ÷ 9 + (16 * 15) ÷ 8 = ?", options: ["54", "50", "60", "45", "55"], correct: 0 },
        { text: "5. 110% of 90 + 90% of 110 = ?", options: ["198", "180", "200", "190", "210"], correct: 0 },
        { text: "6. (2.5 * 0.4)³ * 100 = ?", options: ["100", "10", "1000", "1", "0"], correct: 0 },
        { text: "7. √? + 15² = 20% of 2000", options: ["30625", "25000", "35000", "22500", "40000"], correct: 0 },
        { text: "8. 5/8 of 320 + 3/7 of 490 = ?", options: ["410", "400", "420", "390", "430"], correct: 0 },
        { text: "9. 1.1² + 1.2² + 1.3² = ?", options: ["4.34", "4.24", "4.44", "4.14", "4.54"], correct: 0 },
        { text: "10. (1080 ÷ 18) * 1.5 = ?", options: ["90", "80", "100", "85", "95"], correct: 0 },
        { text: "11. √1024 + √1089 - √1156 = ?", options: ["31", "30", "32", "29", "33"], correct: 0 },
        { text: "12. 1.5 * 12 + 2.5 * 14 = ?", options: ["53", "50", "55", "52", "58"], correct: 0 },

        // --- WRONG NUMBER SERIES ---
        { text: "13. 2, 4, 11, 37, 153, 771 (Logic: *1+2, *2+3, *3+4...)", options: ["None", "37", "11", "4", "771"], correct: 0 },
        { text: "14. 100, 110, 130, 160, 200, 250, 310 (Logic: +10, +20, +30...)", options: ["310", "250", "200", "160", "None"], correct: 0 },
        { text: "15. 1, 3, 6, 10, 15, 21, 27 (Logic: Triangular numbers)", options: ["27", "21", "15", "10", "6"], correct: 0 },
        { text: "16. 5, 15, 45, 135, 405, 1210 (Logic: *3)", options: ["1210", "405", "135", "45", "15"], correct: 0 },
        { text: "17. 10, 12, 16, 24, 40, 72, 134 (Logic: +2, +4, +8, +16, +32, +64)", options: ["134", "72", "40", "24", "16"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 17x + 72 = 0\nII. y² - 19y + 90 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },
        { text: "19. I. x² + 15x + 54 = 0\nII. y² + 17y + 70 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x = √225\nII. y² = 225", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },

        // --- ARITHMETIC ---
        { text: "21. A mixture has Spirit and Water 5:2. If 14L of water added, ratio 5:4. Initial quantity?", options: ["49L", "42L", "35L", "28L", "56L"], correct: 0 },
        { text: "22. P and Q invest 4:5. After 4 months Q adds 20% more. Profit ratio after 1 year?", options: ["12:17", "4:5", "3:4", "11:15", "10:13"], correct: 0 },
        { text: "23. If the ratio of radii of two circles is 3:4, find ratio of their areas.", options: ["9:16", "3:4", "27:64", "1:2", "4:5"], correct: 0 },
        { text: "24. CP of 25 articles is SP of 20. Gain %?", options: ["25%", "20%", "30%", "15%", "10%"], correct: 0 },
        { text: "25. Average of 20 numbers is 18. If a number 38 is added, new average?", options: ["18.95", "19", "19.5", "18.5", "20"], correct: 0 },
        { text: "26. Simple Interest for 4 years at 8% is 640. CI for 2 years at 10% on same sum?", options: ["420", "400", "410", "430", "380"], correct: 0 },
        { text: "27. Speed of boat 12, stream 3. How far can it go downstream in 20 minutes?", options: ["5km", "4km", "6km", "3km", "2km"], correct: 0 },
        { text: "28. A and B together do work in 10 days. A is 25% more efficient. B alone in?", options: ["22.5 days", "20 days", "25 days", "18 days", "24 days"], correct: 0 },
        { text: "29. Perimeter of circle is 44. Find area of square inscribed in it.", options: ["98", "100", "154", "49", "64"], correct: 0 },
        { text: "30. A train of 250m passes a 350m platform in 20s. Speed in km/h?", options: ["108", "90", "100", "72", "80"], correct: 0 },
        { text: "31. Probability of picking a Jack or a King?", options: ["2/13", "1/13", "4/13", "1/26", "1/52"], correct: 0 },
        { text: "32. Surface area of cube is 600. Find its volume.", options: ["1000", "100", "512", "729", "1331"], correct: 0 },
        { text: "33. If 2x + y = 10 and x + 2y = 11, find x+y.", options: ["7", "6", "8", "5", "9"], correct: 0 },
        { text: "34. P, Q, R invest 1/2:1/3:1/4. If Q's share is 400, total profit?", options: ["1300", "1200", "1100", "1000", "1400"], correct: 0 },
        { text: "35. If radius of sphere is doubled, volume increases by?", options: ["700%", "800%", "100%", "300%", "400%"], correct: 0 }
    ],
    "24": [
        { text: "1. 16.66% of 1200 + 33.33% of 1800 + 50% of 200 = ?", options: ["900", "800", "1000", "850", "950"], correct: 0 },
        { text: "2. 1.5² * 1.2² * 100 = ?", options: ["324", "300", "350", "280", "400"], correct: 0 },
        { text: "3. √(12.25) + √(30.25) = ?", options: ["9", "8.5", "9.5", "10", "8"], correct: 0 },
        { text: "4. (22 * 15) ÷ 11 + (18 * 14) ÷ 9 = ?", options: ["58", "60", "56", "54", "62"], correct: 0 },
        { text: "5. 150% of 60 - 50% of 60 = ?", options: ["60", "50", "70", "40", "80"], correct: 0 },
        { text: "6. (0.5)³ * 1000 = ?", options: ["125", "12.5", "1.25", "1250", "0.125"], correct: 0 },
        { text: "7. √? + 12² = 15²", options: ["6561", "5625", "4900", "8100", "3600"], correct: 0 },
        { text: "8. 3/13 of 169 + 4/15 of 225 = ?", options: ["99", "100", "98", "97", "101"], correct: 0 },
        { text: "9. 1.25 * 80 - 0.75 * 40 = ?", options: ["70", "60", "80", "50", "75"], correct: 0 },
        { text: "10. (1440 ÷ 12) * 0.5 = ?", options: ["60", "50", "70", "40", "80"], correct: 0 },
        { text: "11. √676 + √729 - √625 = ?", options: ["28", "25", "29", "27", "30"], correct: 0 },
        { text: "12. 1.1 * 1.3 * 100 = ?", options: ["143", "130", "150", "140", "144"], correct: 0 },

        // --- MISSING NUMBER SERIES ---
        { text: "13. 4, 9, 25, 49, 121, ?", options: ["169", "144", "196", "225", "256"], correct: 0 }, // Prime squares
        { text: "14. 10, 11, 24, 75, ?", options: ["304", "300", "310", "290", "320"], correct: 0 }, // *1+1, *2+2, *3+3...
        { text: "15. 500, 250, 250, 375, ?", options: ["937.5", "750", "800", "1000", "900"], correct: 0 },
        { text: "16. 2, 3, 7, 16, 32, ?", options: ["57", "50", "60", "45", "55"], correct: 0 }, // +1², +2², +3², +4², +5²
        { text: "17. 100, 99, 95, 86, 70, ?", options: ["45", "40", "50", "35", "55"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 25x + 156 = 0\nII. y² - 23y + 132 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "19. I. x² + 19x + 90 = 0\nII. y² + 21y + 110 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 121\nII. y² - 22y + 121 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. Mixture 100L Milk/Water 4:1. 20L replaced with Water. New ratio?", options: ["16:9", "3:2", "4:1", "12:13", "11:9"], correct: 0 },
        { text: "22. P and Q invest 5:6. After 4 months P adds 20%. Ratio after 1 year?", options: ["17:18", "5:6", "11:12", "15:16", "23:24"], correct: 0 },
        { text: "23. If the ratio of sides of two cubes is 3:4, ratio of volumes?", options: ["27:64", "9:16", "3:4", "81:256", "1:2"], correct: 0 },
        { text: "24. Mark up 40%, Discount 15%. Profit %?", options: ["19%", "25%", "20%", "22%", "18%"], correct: 0 },
        { text: "25. Average age of 15 is 20. Teacher added, average is 22. Teacher's age?", options: ["52", "48", "50", "45", "55"], correct: 0 },
        { text: "26. SI for 3 years at 12% is 1080. CI for 2 years at 10%?", options: ["630", "600", "500", "550", "700"], correct: 0 },
        { text: "27. Boat 48km downstream in 3h, 32km upstream in 4h. Still water speed?", options: ["12", "10", "14", "16", "8"], correct: 0 },
        { text: "28. A in 12 days, B in 15, C in 20. Together in?", options: ["5", "6", "4", "8", "10"], correct: 0 },
        { text: "29. Area of square 256. Rectangle same perimeter, length 18. Area?", options: ["252", "260", "240", "256", "248"], correct: 0 },
        { text: "30. Train crosses man (5 km/h same direction) in 10s. Train 65 km/h. Length?", options: ["166.6", "150", "200", "180", "175"], correct: 0 },
        { text: "31. Prob. 2 Kings from 52 cards without replacement?", options: ["1/221", "1/169", "4/663", "1/13", "1/26"], correct: 0 },
        { text: "32. Radius of sphere 3. Surface area?", options: ["36π", "18π", "24π", "12π", "48π"], correct: 0 },
        { text: "33. 2x + 3y = 29 and x + y = 12. Find x-y.", options: ["2", "1", "3", "4", "5"], correct: 0 },
        { text: "34. P twice Q, Q thrice R. Profit ratio?", options: ["6:3:1", "3:2:1", "1:3:6", "2:3:6", "1:2:3"], correct: 0 },
        { text: "35. CP 10% less, SP 30 less, Profit 20%. CP?", options: ["250", "300", "200", "400", "500"], correct: 0 }
    ],
    "25": [
        { text: "1. 33.33% of 1500 + 66.66% of 1200 = ?", options: ["1300", "1200", "1400", "1100", "1500"], correct: 0 },
        { text: "2. 1.4 * 1.5 * 20 = ?", options: ["42", "40", "45", "38", "44"], correct: 0 },
        { text: "3. √(42.25) + √(56.25) = ?", options: ["14", "13.5", "14.5", "15", "13"], correct: 0 },
        { text: "4. (16 * 18) ÷ 12 + (15 * 10) ÷ 5 = ?", options: ["54", "50", "60", "45", "55"], correct: 0 },
        { text: "5. 125% of 80 + 80% of 125 = ?", options: ["200", "150", "250", "180", "220"], correct: 0 },
        { text: "6. (0.4)³ * 1000 = ?", options: ["64", "6.4", "0.64", "640", "6400"], correct: 0 },
        { text: "7. √? + 11² = 13²", options: ["2304", "1600", "2500", "1444", "3600"], correct: 0 },
        { text: "8. 5/12 of 144 + 7/15 of 225 = ?", options: ["165", "160", "170", "155", "175"], correct: 0 },
        { text: "9. 1.5 * 20 - 1.2 * 10 = ?", options: ["18", "15", "20", "16", "14"], correct: 0 },
        { text: "10. (1210 ÷ 11) * 0.2 = ?", options: ["22", "20", "24", "18", "25"], correct: 0 },
        { text: "11. √961 + √1024 - √1089 = ?", options: ["30", "28", "32", "25", "35"], correct: 0 },
        { text: "12. 1.25 * 60 + 0.75 * 120 = ?", options: ["165", "150", "180", "140", "170"], correct: 0 },

        // --- WRONG NUMBER SERIES ---
        { text: "13. 5, 10, 20, 40, 80, 150, 320 (Logic: *2)", options: ["150", "80", "40", "20", "10"], correct: 0 },
        { text: "14. 1, 4, 9, 16, 25, 37, 49 (Logic: n²)", options: ["37", "25", "16", "9", "4"], correct: 0 },
        { text: "15. 120, 114, 108, 102, 96, 92 (Logic: -6)", options: ["92", "96", "102", "114", "120"], correct: 0 },
        { text: "16. 2, 6, 12, 20, 30, 40, 56 (Logic: n² + n)", options: ["40", "30", "20", "12", "6"], correct: 0 },
        { text: "17. 10, 20, 30, 60, 90, 180, 270, 550 (Logic: *2, *1.5...)", options: ["550", "270", "180", "90", "60"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 27x + 180 = 0\nII. y² - 25x + 154 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "19. I. x² + 20x + 91 = 0\nII. y² + 22y + 112 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },
        { text: "20. I. x² = 225\nII. y = √225", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. Mixture 60L Milk/Water 5:1. How much water added for 5:2?", options: ["10L", "5L", "15L", "20L", "12L"], correct: 0 },
        { text: "22. P twice Q. Q thrice time of P. Profit ratio?", options: ["2:3", "3:2", "1:1", "6:1", "1:6"], correct: 0 },
        { text: "23. Volumes ratio of cubes 1:8. Surface areas ratio?", options: ["1:4", "1:2", "1:8", "1:16", "1:1"], correct: 0 },
        { text: "24. Buy 1000, 40% up, 10% discount. Profit?", options: ["260", "300", "250", "240", "350"], correct: 0 },
        { text: "25. Average 20 is 35. Discard 45 and 55. New average?", options: ["33.33", "34", "32.5", "35", "36"], correct: 0 },
        { text: "26. SI 3 years 10% is 1500. CI 2 years 10% on same?", options: ["1050", "1000", "1100", "1200", "950"], correct: 0 },
        { text: "27. Speed 10, stream 2. Time 24km downstream and 24km upstream?", options: ["5h", "4h", "6h", "4.5h", "5.5h"], correct: 0 },
        { text: "28. A in 15, B in 20. Together 4 days. Work left?", options: ["8/15", "7/15", "1/2", "2/3", "1/3"], correct: 0 },
        { text: "29. Perimeter rectangle 60. L:B 3:2. Area?", options: ["216", "200", "180", "240", "150"], correct: 0 },
        { text: "30. Platform 300m in 30s. Train length 200m. Speed km/h?", options: ["60", "72", "50", "54", "66"], correct: 0 },
        { text: "31. Queen or Heart from deck?", options: ["4/13", "1/4", "1/13", "17/52", "1/2"], correct: 0 },
        { text: "32. Radius cylinder 7. Volume height 10?", options: ["1540", "1320", "1760", "1400", "1600"], correct: 0 },
        { text: "33. x + y = 20, x - y = 4. x/y?", options: ["1.5", "1.25", "1.75", "2", "2.25"], correct: 0 },
        { text: "34. P, Q in 4:5. P leaves 4 months. Q profit 1500. P profit?", options: ["400", "300", "500", "600", "800"], correct: 0 },
        { text: "35. Side square up 20%. Area increase?", options: ["44%", "40%", "20%", "50%", "36%"], correct: 0 }
    ],
    "26": [
        // --- SPEED MATH: ADVANCED ---
        { text: "1. 14.28% of 3500 + 11.11% of 4500 + 12.5% of 6400 = ?", options: ["1800", "1750", "1850", "1700", "1900"], correct: 0 },
        { text: "2. (2.5 * 18) + (1.5 * 24) - (0.5 * 60) = ?²", options: ["11", "9", "7", "8", "10"], correct: 1 },
        { text: "3. √(51.84) * 5 + √(0.0025) * 1000 = ?", options: ["86", "81", "90", "76", "96"], correct: 0 },
        { text: "4. (19 * 17) - (13 * 23) = ?", options: ["24", "20", "28", "22", "26"], correct: 0 },
        { text: "5. 450% of 80 + 80% of 450 = ?", options: ["720", "640", "800", "360", "700"], correct: 0 },
        { text: "6. (3/7) of (14/15) of (5/8) of 1600 = ?", options: ["400", "350", "450", "300", "500"], correct: 0 },
        { text: "7. √? + 16² = 20² + 21", options: ["27225", "25600", "30625", "28900", "22500"], correct: 0 },
        { text: "8. 1.75 * 120 + 2.25 * 40 = ?", options: ["300", "280", "320", "310", "290"], correct: 0 },
        { text: "9. 15 * 1.4 * 0.5 * 20 = ?", options: ["210", "190", "200", "220", "180"], correct: 0 },
        { text: "10. 1.2³ * 1000 - 0.8³ * 1000 = ?", options: ["1216", "1116", "1316", "1226", "1126"], correct: 0 },
        { text: "11. 5/6 + 7/8 + 11/12 = ?", options: ["2.625", "2.5", "2.75", "2.425", "2.8"], correct: 0 },
        { text: "12. √(16² + 12²) + √(24² + 7²) = ?", options: ["45", "40", "50", "35", "55"], correct: 0 },

        // --- WRONG NUMBER SERIES ---
        { text: "13. 10, 12, 28, 90, 368, 1840 (Logic: *1+2, *2+4, *3+6...)", options: ["1840", "368", "90", "28", "12"], correct: 0 },
        { text: "14. 5, 13, 29, 61, 125, 253, 508 (Logic: *2+3)", options: ["508", "253", "125", "61", "29"], correct: 0 },
        { text: "15. 2, 5, 14, 41, 122, 365, 1094 (Logic: *3-1)", options: ["365", "122", "41", "14", "5"], correct: 0 },
        { text: "16. 7, 10, 19, 34, 55, 84 (Logic: Difference is 3, 9, 15, 21, 27)", options: ["None", "84", "55", "34", "19"], correct: 0 },
        { text: "17. 1, 4, 27, 256, 3125, 46650 (Logic: n^n)", options: ["46650", "3125", "256", "27", "4"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. 2x² - 11x + 15 = 0\nII. 2y² - 13y + 21 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "19. I. x² + x - 20 = 0\nII. y² - y - 30 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "20. I. x = √[3]{512}\nII. y² = 64", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },

        // --- ARITHMETIC ---
        { text: "21. A container has 80L Milk. 8L is replaced by water. This is done twice more. Final Milk quantity?", options: ["58.32L", "64.8L", "51.2L", "60L", "55.4L"], correct: 0 },
        { text: "22. P, Q, R enter partnership. P invests 1/3, Q invests 1/4, R the rest. Profit ratio?", options: ["4:3:5", "3:4:5", "1:1:1", "4:3:2", "2:3:4"], correct: 0 },
        { text: "23. A sphere of radius 6cm is melted to form a wire of radius 0.2cm. Length in meters?", options: ["72", "18", "36", "54", "48"], correct: 0 },
        { text: "24. Shopkeeper marks up by 60% and gives two successive discounts of 10% and 20%. Profit %?", options: ["15.2%", "20%", "18.4%", "12.5%", "14%"], correct: 0 },
        { text: "25. Average of 11 results is 50. First six is 49, last six is 52. Find 6th result.", options: ["56", "50", "52", "48", "54"], correct: 0 },
        { text: "26. CI for 2nd year on a sum at 10% is 132. Find the sum.", options: ["1200", "1000", "1100", "1300", "1500"], correct: 0 },
        { text: "27. Speed of boat 15 km/h. It takes thrice as long to go upstream as downstream. Stream speed?", options: ["7.5", "5", "10", "3", "6"], correct: 0 },
        { text: "28. A in 20 days, B in 30. They work 7 days. C finishes rest in 10 days. C alone in?", options: ["24 days", "20 days", "25 days", "30 days", "18 days"], correct: 0 },
        { text: "29. Area of square is 484. If same wire is bent into a circle, area of circle?", options: ["616", "154", "308", "462", "1386"], correct: 0 },
        { text: "30. Two trains 120m and 180m cross in 10s (Opposite) and 30s (Same). Speed of faster?", options: ["20 m/s", "15 m/s", "25 m/s", "30 m/s", "10 m/s"], correct: 0 },
        { text: "31. Prob. that the product of numbers on two dice is a multiple of 3?", options: ["5/9", "4/9", "1/2", "1/3", "2/3"], correct: 0 },
        { text: "32. Radius of cylinder up 20%, height down 50%. % change in Volume?", options: ["28% decrease", "20% decrease", "30% decrease", "25% decrease", "10% decrease"], correct: 0 },
        { text: "33. If (x+y)/(x-y) = 7/3, find (x²-y²)/(x²+y²).", options: ["21/29", "10/29", "15/29", "7/29", "12/29"], correct: 0 },
        { text: "34. A's capital is 3x B's and B's is 4x C's. Profit ratio?", options: ["12:4:1", "3:4:1", "1:4:12", "12:3:1", "4:3:1"], correct: 0 },
        { text: "35. If length of rectangle up 20% and breadth up 25%, area up by?", options: ["50%", "45%", "55%", "60%", "40%"], correct: 0 }
    ],
    "27": [
        { text: "1. 37.5% of 1600 + 87.5% of 800 + 62.5% of 400 = ?", options: ["1550", "1500", "1600", "1450", "1650"], correct: 0 },
        { text: "2. 1.1 * 1.2 * 1.3 * 1000 = ?", options: ["1716", "1726", "1706", "1616", "1816"], correct: 0 },
        { text: "3. √(20.25) + √(30.25) + √(42.25) = ?", options: ["16.5", "15.5", "17.5", "16", "17"], correct: 0 },
        { text: "4. (24 * 15) ÷ 18 + (28 * 12) ÷ 14 = ?", options: ["44", "40", "48", "42", "46"], correct: 0 },
        { text: "5. 160% of 250 + 250% of 160 = ?", options: ["800", "400", "600", "1000", "750"], correct: 0 },
        { text: "6. (0.25)³ * 6400 = ?", options: ["100", "50", "150", "200", "80"], correct: 0 },
        { text: "7. √? + 17² = 20² - 11", options: ["10000", "8100", "12100", "6400", "14400"], correct: 0 },
        { text: "8. 4/13 of 1690 + 5/17 of 2890 = ?", options: ["1370", "1300", "1400", "1350", "1450"], correct: 0 },
        { text: "9. 1.5 * 1.5 * 1.5 * 8 = ?", options: ["27", "25", "30", "24", "32"], correct: 0 },
        { text: "10. (1560 ÷ 13) * 0.75 = ?", options: ["90", "80", "100", "85", "95"], correct: 0 },
        { text: "11. √2401 + √2601 - √2209 = ?", options: ["52", "50", "55", "53", "51"], correct: 0 },
        { text: "12. 1.25 * 40 + 2.25 * 80 + 3.25 * 100 = ?", options: ["555", "530", "540", "560", "550"], correct: 0 },

        // --- WRONG NUMBER SERIES ---
        { text: "13. 4, 6, 12, 30, 90, 315, 1260 (Logic: *1.5, *2, *2.5, *3...)", options: ["None", "1260", "315", "90", "30"], correct: 0 },
        { text: "14. 10, 20, 22, 44, 46, 92, 96 (Logic: *2, +2, *2, +2...)", options: ["96", "92", "46", "44", "22"], correct: 0 },
        { text: "15. 5, 7, 13, 25, 45, 87 (Logic: Difference is 2, 6, 12, 20, 30...)", options: ["87", "45", "25", "13", "7"], correct: 0 },
        { text: "16. 2, 12, 36, 80, 150, 250 (Logic: n³+n²)", options: ["250", "150", "80", "36", "12"], correct: 0 },
        { text: "17. 1, 2, 5, 14, 41, 124 (Logic: *3-1)", options: ["124", "41", "14", "5", "2"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 20x + 96 = 0\nII. y² - 25y + 156 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 1 },
        { text: "19. I. 3x² - 13x + 14 = 0\nII. 3y² - 17y + 20 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "20. I. x = √[3]{729}\nII. y² = 81", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },

        // --- ARITHMETIC ---
        { text: "21. A mixture 60L Milk/Water 5:1. How much water added for 3:1?", options: ["4L", "10L", "5L", "12L", "8L"], correct: 0 },
        { text: "22. P invests 1/3 of capital for 1/3 of time, Q 1/6 for 1/6 time, R rest for full time. Ratio?", options: ["4:1:18", "2:1:6", "1:1:1", "4:1:12", "6:2:9"], correct: 0 },
        { text: "23. Radius of circle and side of square same. Ratio of their areas?", options: ["11:7", "14:11", "7:4", "22:7", "1:1"], correct: 3 },
        { text: "24. Buy 10 items for 8, sell 8 for 10. Gain %?", options: ["56.25%", "50%", "60%", "44%", "62.5%"], correct: 0 },
        { text: "25. Average of 10 numbers is 40. Later found 36 was misread as 63. Correct average?", options: ["37.3", "38.5", "39.1", "36.7", "37.9"], correct: 0 },
        { text: "26. CI for 2 years 10% is 2100. Find SI for same sum, time, rate.", options: ["2000", "1800", "1900", "2200", "1500"], correct: 0 },
        { text: "27. Boat goes 30km upstream and 44km downstream in 10h. Upstream speed 5, downstream 11. Stream speed?", options: ["3 km/h", "2 km/h", "4 km/h", "1.5 km/h", "2.5 km/h"], correct: 0 },
        { text: "28. A and B in 10 days, B and C in 15 days, C and A in 20 days. Together in?", options: ["9.23", "10.5", "8.75", "11.2", "9.5"], correct: 0 },
        { text: "29. Perimeter of rectangle 60, Length 18. Area of square with same perimeter?", options: ["225", "144", "256", "100", "196"], correct: 0 },
        { text: "30. Train crosses 162m platform in 18s and 120m platform in 15s. Train length?", options: ["90m", "80m", "100m", "110m", "120m"], correct: 0 },
        { text: "31. Prob. of 2 heads in 3 tosses of a coin?", options: ["3/8", "1/2", "1/4", "5/8", "1/8"], correct: 0 },
        { text: "32. Cone radius 3, height 4. Find Total Surface Area.", options: ["24π", "15π", "12π", "18π", "21π"], correct: 0 },
        { text: "33. 5/(x+y) + 1/(x-y) = 2; 15/(x+y) - 5/(x-y) = -2. Find x.", options: ["3", "2", "4", "5", "1"], correct: 0 },
        { text: "34. P, Q invest 3:5. After 6 months R joins with capital equal to Q. Profit ratio at year end?", options: ["6:10:5", "3:5:5", "3:5:2.5", "1:1:1", "6:10:3"], correct: 0 },
        { text: "35. Side of equilateral triangle increased by 20%. % change in area?", options: ["44%", "40%", "20%", "36%", "50%"], correct: 0 }
    ],
    "28": [
        { text: "1. √(0.0001) * 1000 + √(0.01) * 100 = ?", options: ["11", "10", "12", "1.1", "101"], correct: 0 },
        { text: "2. 18.18% of 2200 + 9.09% of 4400 = ?", options: ["800", "700", "600", "900", "750"], correct: 0 },
        { text: "3. (1.5)² + (2.5)² + (3.5)² = ?", options: ["20.75", "18.25", "22.5", "21.25", "19.75"], correct: 0 },
        { text: "4. (26 * 14) + (13 * 18) = ?", options: ["598", "600", "580", "610", "590"], correct: 0 },
        { text: "5. 240% of 50 + 50% of 240 = ?", options: ["240", "120", "360", "200", "150"], correct: 0 },
        { text: "6. (0.125) * 800 + (0.375) * 1600 = ?", options: ["700", "600", "800", "500", "750"], correct: 0 },
        { text: "7. √? + 15² = 25² - 100", options: ["90000", "110000", "810000", "100000", "120000"], correct: 1 },
        { text: "8. 1.2 * 1.5 * 1.8 * 100 = ?", options: ["324", "300", "350", "280", "340"], correct: 0 },
        { text: "9. 7/15 of 450 + 8/13 of 390 = ?", options: ["450", "440", "460", "430", "470"], correct: 0 },
        { text: "10. (1440 ÷ 16) * 1.1 = ?", options: ["99", "90", "110", "100", "95"], correct: 0 },
        { text: "11. √[3]{1331} + √[3]{1728} - √[3]{729} = ?", options: ["14", "12", "15", "13", "16"], correct: 0 },
        { text: "12. 1.75 * 40 + 0.25 * 120 = ?", options: ["100", "90", "110", "80", "120"], correct: 0 },

        // --- WRONG NUMBER SERIES ---
        { text: "13. 2, 3, 7, 22, 89, 440 (Logic: *1+1, *2+1... no: *1+1, *2+1, *3+1...)", options: ["440", "89", "22", "7", "3"], correct: 0 },
        { text: "14. 10, 14, 23, 39, 64, 100, 149 (Logic: +2², +3², +4²...)", options: ["None", "149", "100", "64", "39"], correct: 0 },
        { text: "15. 1, 2, 6, 15, 31, 56, 91 (Logic: +1², +2², +3²...)", options: ["91", "56", "31", "15", "6"], correct: 0 },
        { text: "16. 50, 48, 44, 38, 30, 22 (Logic: -2, -4, -6...)", options: ["22", "30", "38", "44", "48"], correct: 0 },
        { text: "17. 3, 10, 29, 66, 127, 218, 345 (Logic: n³+2)", options: ["345", "218", "127", "66", "29"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 29x + 210 = 0\nII. y² - 28y + 195 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },
        { text: "19. I. x² + 21x + 110 = 0\nII. y² + 23y + 132 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 729\nII. y = √[3]{19683}", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. Mixture 80L Milk/Water 3:1. How much Milk added to make it 4:1?", options: ["20L", "10L", "15L", "25L", "5L"], correct: 0 },
        { text: "22. P, Q, R invest 5:6:8. P for 12m, Q for 10m, R for 8m. Profit ratio?", options: ["15:15:16", "5:6:8", "12:10:8", "1:1:1", "15:12:16"], correct: 0 },
        { text: "23. The diagonal of a rectangle is 17 and perimeter 46. Find Area.", options: ["120", "100", "144", "150", "80"], correct: 0 },
        { text: "24. Buy 12 for 10, sell 10 for 12. Gain %?", options: ["44%", "20%", "25%", "50%", "36%"], correct: 0 },
        { text: "25. Average of 5 numbers is 27. If one excluded, average becomes 25. Excluded number?", options: ["35", "30", "25", "40", "45"], correct: 0 },
        { text: "26. Difference between CI and SI for 3 years at 10% is 31. Principal?", options: ["1000", "1500", "2000", "800", "1200"], correct: 0 },
        { text: "27. Speed of boat 10, stream 2. Average speed for round trip?", options: ["9.6", "10", "8.4", "10.2", "9"], correct: 0 },
        { text: "28. A in 10, B in 12, C in 15. A leaves after 2 days. B and C finish in?", options: ["3 days", "4 days", "2 days", "5 days", "2.5 days"], correct: 0 },
        { text: "29. Area of circle 616. Find its circumference.", options: ["88", "44", "132", "176", "110"], correct: 0 },
        { text: "30. Train crosses 100m platform in 10s and 150m platform in 12s. Speed in m/s?", options: ["25", "20", "30", "15", "10"], correct: 0 },
        { text: "31. Prob. of drawing a King and a Queen from 52 cards without replacement?", options: ["8/663", "1/169", "4/663", "1/13", "1/26"], correct: 0 },
        { text: "32. Volume of sphere 38808. Find radius.", options: ["21", "14", "28", "7", "35"], correct: 0 },
        { text: "33. If x + y = 10 and x² + y² = 58, find xy.", options: ["21", "20", "22", "19", "25"], correct: 0 },
        { text: "34. P, Q, R invest 2000, 3000, 4000. After 4m P withdraws half. Ratio?", options: ["10:18:24", "2:3:4", "5:9:12", "1:1:1", "4:6:8"], correct: 2 },
        { text: "35. If height of cone doubled, radius halved, Volume?", options: ["Decreases by 50%", "Same", "Doubles", "Increases by 50%", "Decreases by 25%"], correct: 0 }
    ],
    "29": [
        { text: "1. 3/19 of 6859 + 2/17 of 4913 = ?", options: ["1660", "1500", "1700", "1600", "1550"], correct: 0 },
        { text: "2. (45 * 45) - (35 * 35) = ? * 20", options: ["40", "30", "50", "45", "35"], correct: 1 },
        { text: "3. √(57.76) + √(67.24) - √(77.44) = ?", options: ["7", "6.5", "7.5", "8", "6"], correct: 1 },
        { text: "4. (32 * 12) ÷ 16 + (26 * 15) ÷ 13 = ?", options: ["54", "50", "60", "45", "55"], correct: 1 },
        { text: "5. 175% of 400 + 400% of 175 = ?", options: ["1400", "700", "1000", "1200", "800"], correct: 0 },
        { text: "6. (0.5) * (0.4) * (0.3) * 1000 = ?", options: ["60", "6", "0.6", "600", "0.06"], correct: 0 },
        { text: "7. √? + 18² = 20² + 24", options: ["10000", "8100", "12100", "14400", "6400"], correct: 0 },
        { text: "8. 5/14 of 1960 + 3/16 of 2560 = ?", options: ["1180", "1100", "1200", "1150", "1250"], correct: 0 },
        { text: "9. 1.1³ + 1.2³ + 1.3³ = ?", options: ["5.256", "5.126", "5.366", "5.026", "5.456"], correct: 0 },
        { text: "10. (1728 ÷ 12) * 1.5 = ?", options: ["216", "144", "200", "180", "220"], correct: 0 },
        { text: "11. √2809 + √3025 - √2704 = ?", options: ["56", "55", "57", "54", "58"], correct: 0 },
        { text: "12. 2.25 * 80 + 1.25 * 160 = ?", options: ["380", "360", "400", "370", "390"], correct: 0 },

        // --- WRONG NUMBER SERIES ---
        { text: "13. 1, 2, 10, 37, 101, 226, 442 (Logic: +1³, +2³, +3³... no: +1, +8, +27...)", options: ["442", "226", "101", "37", "10"], correct: 0 },
        { text: "14. 5, 6, 14, 45, 184, 925, 5556 (Logic: *1+1, *2+2...)", options: ["None", "5556", "925", "184", "45"], correct: 0 },
        { text: "15. 10, 15, 24, 35, 54, 75, 100 (Logic: Difference is 5, 9, 11... no: Primes?)", options: ["54", "35", "24", "15", "75"], correct: 0 },
        { text: "16. 2, 4, 12, 48, 240, 1440, 10040 (Logic: *2, *3, *4...)", options: ["10040", "1440", "240", "48", "12"], correct: 0 },
        { text: "17. 1, 8, 27, 64, 125, 216, 344 (Logic: n³)", options: ["344", "216", "125", "64", "27"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 32x + 255 = 0\nII. y² - 31y + 240 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 4 },
        { text: "19. I. 2x² + 15x + 27 = 0\nII. 2y² + 19y + 45 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x = √[3]{3375}\nII. y² = 225", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },

        // --- ARITHMETIC ---
        { text: "21. Mixture 100L Milk/Water 4:1. 20L replaced with Water. New ratio?", options: ["16:9", "3:2", "4:1", "12:13", "11:9"], correct: 0 },
        { text: "22. P and Q invest 5:6. After 4 months P adds 20%. Ratio after 1 year?", options: ["17:18", "5:6", "11:12", "15:16", "23:24"], correct: 0 },
        { text: "23. If sides of two cubes in ratio 3:4, ratio of volumes?", options: ["27:64", "9:16", "3:4", "81:256", "1:2"], correct: 0 },
        { text: "24. Mark up 40%, Discount 15%. Profit %?", options: ["19%", "25%", "20%", "22%", "18%"], correct: 0 },
        { text: "25. Average age of 15 is 20. Teacher added, average is 22. Teacher's age?", options: ["52", "48", "50", "45", "55"], correct: 0 },
        { text: "26. SI for 3 years at 12% is 1080. CI for 2 years at 10%?", options: ["630", "600", "500", "550", "700"], correct: 0 },
        { text: "27. Boat 48km downstream in 3h, 32km upstream in 4h. Still water speed?", options: ["12", "10", "14", "16", "8"], correct: 0 },
        { text: "28. A in 12, B in 15, C in 20. Together in?", options: ["5", "6", "4", "8", "10"], correct: 0 },
        { text: "29. Area of square 256. Rectangle same perimeter, length 18. Area?", options: ["252", "260", "240", "256", "248"], correct: 0 },
        { text: "30. Train crosses man (5 km/h same direction) in 10s. Train 65 km/h. Length?", options: ["166.6", "150", "200", "180", "175"], correct: 0 },
        { text: "31. Prob. 2 Kings from 52 cards without replacement?", options: ["1/221", "1/169", "4/663", "1/13", "1/26"], correct: 0 },
        { text: "32. Surface area of sphere 154. Find radius.", options: ["3.5", "7", "14", "1.75", "10.5"], correct: 0 },
        { text: "33. If 2x + 3y = 29 and x + y = 12. Find x-y.", options: ["2", "1", "3", "4", "5"], correct: 0 },
        { text: "34. Ratio of land to water Northern hemisphere 2:3. Southern hemisphere 4:11. Earth?", options: ["1:2", "2:3", "3:5", "4:7", "1:1"], correct: 0 },
        { text: "35. CP 10% less, SP 30 less, Profit 20%. Initial CP?", options: ["250", "300", "200", "400", "500"], correct: 0 }
    ],
    "30": [
        { text: "1. (√1331 * √1331) / 11 + 121 = ? * 2", options: ["121", "110", "132", "144", "100"], correct: 0 },
        { text: "2. 1/2 + 1/6 + 1/12 + 1/20 + 1/30 + 1/42 = ?", options: ["6/7", "5/6", "1", "1/2", "3/4"], correct: 0 },
        { text: "3. 1.25 * 80 + 2.5 * 40 + 5.0 * 20 = ?", options: ["300", "250", "350", "200", "400"], correct: 0 },
        { text: "4. √(1521) + √(1681) + √(1849) = ?", options: ["123", "120", "125", "115", "130"], correct: 0 },
        { text: "5. 450% of 200 - 200% of 450 = ?", options: ["0", "900", "450", "100", "200"], correct: 0 },
        { text: "6. (0.1) * (0.1) * (0.1) * 10^6 = ?", options: ["1000", "100", "10", "10000", "1"], correct: 0 },
        { text: "7. √? + 14² = 20² - 4", options: ["40000", "10000", "25000", "14400", "16000"], correct: 0 },
        { text: "8. 3/7 of 343 + 4/9 of 729 = ?", options: ["471", "450", "460", "480", "440"], correct: 0 },
        { text: "9. 1.5 * 1.6 * 1.7 * 10 = ?", options: ["40.8", "40", "41", "39.8", "42"], correct: 0 },
        { text: "10. (2400 ÷ 12) * 0.05 = ?", options: ["10", "5", "15", "20", "2"], correct: 0 },
        { text: "11. √3721 + √3844 - √3969 = ?", options: ["60", "58", "62", "55", "65"], correct: 0 },
        { text: "12. 1.1 * 1.2 * 1.3 * 1.4 * 100 = ?", options: ["240.24", "240", "241.24", "239.24", "242"], correct: 0 },

        // --- WRONG NUMBER SERIES ---
        { text: "13. 2, 10, 30, 68, 120, 222 (Logic: n³ + n)", options: ["120", "68", "30", "10", "2"], correct: 0 },
        { text: "14. 5, 11, 23, 47, 95, 191, 382 (Logic: *2+1)", options: ["382", "191", "95", "47", "23"], correct: 0 },
        { text: "15. 100, 99, 91, 64, 0, -125 (Logic: -1³, -2³, -3³...)", options: ["None", "-125", "0", "64", "91"], correct: 0 },
        { text: "16. 7, 8, 18, 57, 232, 1165, 6996 (Logic: *1+1, *2+2...)", options: ["None", "6996", "1165", "232", "57"], correct: 0 },
        { text: "17. 1, 3, 7, 15, 31, 63, 126 (Logic: 2^n - 1)", options: ["126", "63", "31", "15", "7"], correct: 0 },

        // --- QUADRATIC ---
        { text: "18. I. x² - 35x + 306 = 0\nII. y² - 34x + 288 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 2 },
        { text: "19. I. x² + 25x + 156 = 0\nII. y² + 27y + 182 = 0", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 0 },
        { text: "20. I. x² = 1024\nII. y = √1024", options: ["x > y", "x < y", "x ≥ y", "x ≤ y", "CND"], correct: 3 },

        // --- ARITHMETIC ---
        { text: "21. A sum doubles in 4 years CI. 8 times in?", options: ["12 years", "8 years", "16 years", "10 years", "20 years"], correct: 0 },
        { text: "22. Cone, Hemisphere, Cylinder same base and height. Volumes ratio?", options: ["1:2:3", "3:2:1", "1:1:1", "1:3:2", "2:3:1"], correct: 0 },
        { text: "23. 3-digit numbers from 1,2,3,4,5 without repetition divisible by 2?", options: ["24", "12", "60", "48", "36"], correct: 0 },
        { text: "24. Pipe A fills 10h, B 12h, C empties 20h. A always open, B, C alternate 1h. Tank fills in?", options: ["7.5h", "8h", "6h", "7h", "9h"], correct: 0 },
        { text: "25. Average of 10 matches is 32. Next match score for average 33?", options: ["43", "42", "44", "41", "45"], correct: 0 },
        { text: "26. CI 10% 2y is 420. Find sum.", options: ["2000", "1000", "3000", "2500", "1500"], correct: 0 },
        { text: "27. Speed boat 10, stream 2. Upstream 24km time?", options: ["3h", "2h", "4h", "2.5h", "3.5h"], correct: 0 },
        { text: "28. A in 15, B in 20. Together 4 days. Work left?", options: ["8/15", "7/15", "1/2", "2/3", "1/3"], correct: 0 },
        { text: "29. Perimeter rectangle 60. L:B 3:2. Area?", options: ["216", "200", "180", "240", "150"], correct: 0 },
        { text: "30. Train 200m, Platform 300m, Time 30s. Speed km/h?", options: ["60", "72", "50", "54", "66"], correct: 0 },
        { text: "31. Queen or Heart from deck?", options: ["4/13", "1/4", "1/13", "17/52", "1/2"], correct: 0 },
        { text: "32. Radius cylinder 7, Height 10. Volume?", options: ["1540", "1320", "1760", "1400", "1600"], correct: 0 },
        { text: "33. x+y=20, x-y=4. x/y?", options: ["1.5", "1.25", "1.75", "2", "2.25"], correct: 1 },
        { text: "34. P, Q in 4:5. P leaves 4m. Q profit 1500. P profit?", options: ["400", "300", "500", "600", "800"], correct: 0 },
        { text: "35. Side square up 20%. Area up?", options: ["44%", "40%", "20%", "50%", "36%"], correct: 0 }
    ],
};