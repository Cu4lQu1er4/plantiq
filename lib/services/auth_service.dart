import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import 'api_service.dart';

Future<Map<String, dynamic>> login(String username, String password) async {
  final response = await http.post(
    Uri.parse(loginUrl),
    headers: {'Content-Type': 'application/json'},
    body: json.encode({'username': username, 'password': password}),
  );

  final data = json.decode(utf8.decode(response.bodyBytes));

  if (response.statusCode == 200 && data['access'] != null) {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('access_token', data['access']);
    await prefs.setString('refresh_token', data['refresh']);
  }

  return data;
}

Future<Map<String, dynamic>> register(Map<String, String> user) async {
  final response = await http.post(
    Uri.parse(registerUrl),
    headers: {'Content-Type': 'application/json'},
    body: json.encode(user),
  );

  return json.decode(utf8.decode(response.bodyBytes));
}

Future<bool> validarToken() async {
  final prefs = await SharedPreferences.getInstance();
  final token = prefs.getString('access_token');

  if (token == null) return false;

  final response = await http.get(
    Uri.parse(validateUrl),
    headers: {'Authorization': 'Bearer $token'},
  );

  return response.statusCode == 200;
}
