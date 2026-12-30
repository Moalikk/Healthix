<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\ChatAssistant;
use Illuminate\Http\Request;

class ChatController extends Controller
{
    public function chat(Request $request, ChatAssistant $assistant)
    {
        $data = $request->validate([
            'messages' => 'required|array|min:1|max:30',
            'messages.*.role' => 'required|in:user,assistant',
            'messages.*.content' => 'required|string|min:1|max:1000',
            'lang' => 'nullable|in:en,id',
        ]);

        // Ambil 16 pesan terakhir; percakapan harus dimulai dari pesan user dan berakhir di pesan user
        $messages = array_slice($data['messages'], -16);
        while ($messages && $messages[0]['role'] !== 'user') {
            array_shift($messages);
        }
        if (!$messages || end($messages)['role'] !== 'user') {
            return response()->json(['message' => 'The last message must be from the user.'], 422);
        }

        return response()->json([
            'data' => $assistant->reply(array_values($messages), $data['lang'] ?? 'en'),
        ]);
    }
}
