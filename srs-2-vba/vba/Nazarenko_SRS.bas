Attribute VB_Name = "Nazarenko_SRS"
'==============================================================
' СРС ПМ 01, РО 1.4 — Назаренко Роман Павлович, группа 2 ПВТ 25-2
' Модуль с примерами по всем темам СРС
'==============================================================
Option Explicit

' ---- Тема 7: область действия переменных ----
Public gReportTitle As String          ' глобальная: видна во всех модулях
Private mRunCount As Long              ' уровня модуля: видна только в этом модуле
Const SHEET_DATA As String = "Данные"
Const SHEET_REPORT As String = "Отчёт"

'--------------------------------------------------------------
' Тема 1, 8: цель — автоматически строить отчёт по продажам
'--------------------------------------------------------------
Public Sub CreateTestData()
    Dim ws As Worksheet, i As Long
    Dim managers As Variant, goods As Variant
    managers = Array("Иванов", "Петров", "Сидорова", "Ким")
    goods = Array("Ноутбук", "Мышь", "Монитор", "SSD", "Клавиатура")

    Set ws = GetOrCreateSheet(SHEET_DATA)
    ws.Cells.Clear
    ws.Range("A1:E1").Value = Array("Дата", "Менеджер", "Товар", "Кол-во", "Сумма")
    Randomize
    For i = 2 To 51
        ws.Cells(i, 1).Value = DateSerial(2026, 9, 1) + Int(Rnd * 90)
        ws.Cells(i, 2).Value = managers(Int(Rnd * 4))
        ws.Cells(i, 3).Value = goods(Int(Rnd * 5))
        ws.Cells(i, 4).Value = 1 + Int(Rnd * 10)
        ws.Cells(i, 5).Value = ws.Cells(i, 4).Value * (5000 + Int(Rnd * 95000))
    Next i
    ws.Columns("A:E").AutoFit
    MsgBox "Создано 50 строк тестовых данных", vbInformation
End Sub

'--------------------------------------------------------------
' Тема 2: сортировка, фильтрация и формирование отчёта
'--------------------------------------------------------------
Public Sub BuildSalesReport()
    Dim wsD As Worksheet, wsR As Worksheet
    Dim lastRow As Long, rng As Range

    mRunCount = mRunCount + 1
    gReportTitle = "Отчёт по продажам (запуск №" & mRunCount & ")"

    Set wsD = ThisWorkbook.Worksheets(SHEET_DATA)
    lastRow = wsD.Cells(wsD.Rows.Count, 1).End(xlUp).Row
    If lastRow < 2 Then MsgBox "Нет данных": Exit Sub
    Set rng = wsD.Range("A1:E" & lastRow)

    Application.ScreenUpdating = False

    ' Сортировка: по менеджеру, затем по сумме (убывание)
    With wsD.Sort
        .SortFields.Clear
        .SortFields.Add Key:=wsD.Range("B2:B" & lastRow), Order:=xlAscending
        .SortFields.Add Key:=wsD.Range("E2:E" & lastRow), Order:=xlDescending
        .SetRange rng
        .Header = xlYes
        .Apply
    End With

    ' Фильтрация: только крупные продажи (> 100 000) копируем в отчёт
    Set wsR = GetOrCreateSheet(SHEET_REPORT)
    wsR.Cells.Clear
    wsR.Range("A1").Value = gReportTitle
    wsR.Range("A1").Font.Bold = True
    wsR.Range("A1").Font.Size = 14

    rng.AutoFilter Field:=5, Criteria1:=">100000"
    rng.SpecialCells(xlCellTypeVisible).Copy wsR.Range("A3")
    wsD.AutoFilterMode = False

    ' Итоги по менеджерам
    AddTotalsByManager wsD, wsR, lastRow

    wsR.Columns("A:H").AutoFit
    Application.ScreenUpdating = True
    wsR.Activate
    MsgBox "Отчёт сформирован", vbInformation
End Sub

Private Sub AddTotalsByManager(wsD As Worksheet, wsR As Worksheet, lastRow As Long)
    ' Тема 6: хранение данных в словаре (Dictionary)
    Dim dict As Object, i As Long, key As Variant, r As Long
    Set dict = CreateObject("Scripting.Dictionary")
    For i = 2 To lastRow
        key = wsD.Cells(i, 2).Value
        dict(key) = dict(key) + wsD.Cells(i, 5).Value
    Next i
    wsR.Range("G3:H3").Value = Array("Менеджер", "Итого, тг")
    wsR.Range("G3:H3").Font.Bold = True
    r = 4
    For Each key In dict.Keys
        wsR.Cells(r, 7).Value = key
        wsR.Cells(r, 8).Value = dict(key)
        wsR.Cells(r, 8).NumberFormat = "# ##0"
        r = r + 1
    Next key
End Sub

'--------------------------------------------------------------
' Тема 3: управление циклами и досрочный выход
'--------------------------------------------------------------
Public Sub FindFirstBigSale()
    Dim ws As Worksheet, i As Long, found As Boolean
    Set ws = ThisWorkbook.Worksheets(SHEET_DATA)
    For i = 2 To ws.Cells(ws.Rows.Count, 1).End(xlUp).Row
        If ws.Cells(i, 5).Value > 500000 Then
            found = True
            Exit For                    ' досрочный выход из For
        End If
    Next i
    If found Then
        MsgBox "Первая продажа > 500 000 в строке " & i
    Else
        MsgBox "Таких продаж нет"
    End If
End Sub

Public Sub LoopDemo()
    Dim n As Long, s As Long, k As Long
    ' Do While с условием выхода
    n = 0
    Do While True
        n = n + 1
        If n Mod 2 = 0 Then GoTo NextIter   ' пропуск итерации (аналог continue)
        s = s + n
        If s > 100 Then Exit Do             ' досрочный выход из Do
NextIter:
    Loop
    ' Do ... Loop Until
    k = 1
    Do
        k = k * 2
    Loop Until k >= 1000
    Debug.Print "Сумма нечётных до >100: "; s; " Степень двойки >=1000: "; k
End Sub

'--------------------------------------------------------------
' Тема 4: алгоритм с повторяющимися действиями (факториал, НОД)
'--------------------------------------------------------------
Public Function Factorial(ByVal n As Long) As Double
    Dim i As Long
    Factorial = 1
    For i = 2 To n
        Factorial = Factorial * i
    Next i
End Function

Public Function NOD(ByVal a As Long, ByVal b As Long) As Long
    Do While b <> 0
        Dim t As Long
        t = b
        b = a Mod b
        a = t
    Loop
    NOD = a
End Function

'--------------------------------------------------------------
' Тема 5: оператор присваивания и выражения
'--------------------------------------------------------------
Public Sub AssignmentDemo()
    Dim price As Currency, qty As Integer, total As Currency
    Dim name As String, isBig As Boolean, ws As Worksheet

    price = 12500                       ' простое присваивание
    qty = 3
    total = price * qty * (1 - 0.05)    ' арифметическое выражение со скидкой 5%
    name = "Товар: " & "SSD"            ' конкатенация строк
    isBig = (total > 30000) And (qty >= 2)   ' логическое выражение
    Set ws = ActiveSheet                ' присваивание объекта — через Set
    Let qty = qty + 1                   ' устаревшая форма с Let

    Debug.Print name, total, isBig, qty, 17 \ 5, 17 Mod 5, 2 ^ 10
End Sub

'--------------------------------------------------------------
' Тема 6: массивы и пользовательский тип
'--------------------------------------------------------------
Public Sub ArrayDemo()
    Dim data As Variant, i As Long, sum As Double
    data = ThisWorkbook.Worksheets(SHEET_DATA).Range("E2:E51").Value  ' диапазон в массив
    For i = LBound(data, 1) To UBound(data, 1)
        sum = sum + data(i, 1)
    Next i
    MsgBox "Сумма (через массив): " & Format(sum, "# ##0")

    Dim days() As String
    ReDim days(1 To 3)
    days(1) = "Пн": days(2) = "Вт": days(3) = "Ср"
    ReDim Preserve days(1 To 4)
    days(4) = "Чт"
    Debug.Print Join(days, ", ")
End Sub

'--------------------------------------------------------------
' Тема 7: время жизни переменных
'--------------------------------------------------------------
Public Sub LifetimeDemo()
    Dim localCounter As Long       ' локальная: обнуляется при каждом вызове
    Static staticCounter As Long   ' статическая: сохраняет значение между вызовами
    localCounter = localCounter + 1
    staticCounter = staticCounter + 1
    mRunCount = mRunCount + 1
    Debug.Print "Local="; localCounter; " Static="; staticCounter; " Module="; mRunCount
End Sub

'--------------------------------------------------------------
' Вспомогательная функция
'--------------------------------------------------------------
Private Function GetOrCreateSheet(ByVal sheetName As String) As Worksheet
    On Error Resume Next
    Set GetOrCreateSheet = ThisWorkbook.Worksheets(sheetName)
    On Error GoTo 0
    If GetOrCreateSheet Is Nothing Then
        Set GetOrCreateSheet = ThisWorkbook.Worksheets.Add(After:=ThisWorkbook.Worksheets(ThisWorkbook.Worksheets.Count))
        GetOrCreateSheet.Name = sheetName
    End If
End Function
